import AVFoundation
import Foundation
import Speech

@MainActor
final class GameCapture {
    private final class Session {
        let id: Int
        let target: String
        let file = FileManager.default.temporaryDirectory
            .appendingPathComponent("sound-island-\(UUID().uuidString).m4a")
        var recorder: AVAudioRecorder?
        var meter: Timer?
        var transcribeTask: SFSpeechRecognitionTask?
        var recognitionTimeout: DispatchWorkItem?
        var partial: SFSpeechRecognitionResult?
        var startedAt: TimeInterval = 0
        var endpoint = VoiceEndpoint(startedAt: 0)
        var recording = false
        var audioPrepared = false
        var reason = "silence"

        init(id: Int, target: String) { self.id = id; self.target = target }
    }

    private let recognizer = SFSpeechRecognizer(locale: Locale(identifier: "en-US"))
    private let audio = AVAudioSession.sharedInstance()
    private let send: ([String: Any]) -> Void
    private var session: Session?

    var supportsRecognition: Bool { recognizer != nil }

    init(send: @escaping ([String: Any]) -> Void) {
        self.send = send
    }

    func configurePlayback() {
        try? audio.setCategory(.playback, mode: .default)
    }

    func start(id: Int, wantsRecognition: Bool, target: String) {
        cancel()
        let next = Session(id: id, target: target)
        session = next
        switch audio.recordPermission {
        case .granted:
            startWithPermission(next, wantsRecognition: wantsRecognition)
        case .denied:
            sendError(next, name: "NotAllowedError")
        default:
            send(["id": id, "kind": "state", "phase": "permission"])
            audio.requestRecordPermission { [weak self, weak next] allowed in
                DispatchQueue.main.async {
                    guard let self, let next, self.session === next else { return }
                    if allowed { self.startWithPermission(next, wantsRecognition: wantsRecognition) }
                    else { self.sendError(next, name: "NotAllowedError") }
                }
            }
        }
    }

    private func startWithPermission(_ active: Session, wantsRecognition: Bool) {
        guard wantsRecognition, recognizer != nil, SFSpeechRecognizer.authorizationStatus() == .notDetermined else {
            record(active, wantsRecognition: wantsRecognition)
            return
        }
        send(["id": active.id, "kind": "state", "phase": "recognition-permission"])
        SFSpeechRecognizer.requestAuthorization { [weak self, weak active] _ in
            DispatchQueue.main.async {
                guard let self, let active, self.session === active else { return }
                self.record(active, wantsRecognition: true)
            }
        }
    }

    private func record(_ active: Session, wantsRecognition: Bool) {
        send(["id": active.id, "kind": "state", "phase": "preparing"])
        do {
            try audio.setCategory(.playAndRecord, mode: .default, options: [.defaultToSpeaker])
            active.audioPrepared = true
            try audio.setActive(true)
            let recorder = try AVAudioRecorder(url: active.file, settings: [
                AVFormatIDKey: kAudioFormatMPEG4AAC,
                AVSampleRateKey: 24_000,
                AVNumberOfChannelsKey: 1,
                AVEncoderBitRateKey: 64_000
            ])
            active.recorder = recorder
            recorder.isMeteringEnabled = true
            guard recorder.record(forDuration: 8) else {
                sendError(active, name: "NotReadableError")
                return
            }
            active.startedAt = ProcessInfo.processInfo.systemUptime
            active.endpoint = VoiceEndpoint(startedAt: active.startedAt)
            active.recording = true
            let timer = Timer(timeInterval: 0.04, repeats: true) { [weak self, weak active] _ in
                Task { @MainActor in
                    guard let self, let active, self.session === active, active.recording else { return }
                    let now = ProcessInfo.processInfo.systemUptime
                    guard recorder.isRecording, now - active.startedAt < 8 else {
                        self.stop(active, wantsRecognition: wantsRecognition, reason: "timeout")
                        return
                    }
                    recorder.updateMeters()
                    let power = recorder.averagePower(forChannel: 0)
                    if active.endpoint.sample(decibels: power, at: now) {
                        self.stop(active, wantsRecognition: wantsRecognition, reason: "silence")
                        return
                    }
                    let amplitude = power.isFinite ? min(1, pow(10.0, Double(power) / 20) * 14) : 0
                    self.send(["id": active.id, "kind": "level", "level": amplitude])
                }
            }
            active.meter = timer
            RunLoop.main.add(timer, forMode: .common)
            send(["id": active.id, "kind": "state", "phase": "recording"])
        } catch {
            sendError(active, name: "NotReadableError")
        }
    }

    func stop(id: Int, wantsRecognition: Bool) {
        guard let active = session, active.id == id, active.recording else { return }
        stop(active, wantsRecognition: wantsRecognition, reason: "stopped")
    }

    private func stop(_ active: Session, wantsRecognition: Bool, reason: String) {
        active.reason = reason
        send(["id": active.id, "kind": "state", "phase": "processing"])
        releaseMicrophone(active)
        guard wantsRecognition else { deliverRecording(active, status: "disabled"); return }
        guard active.endpoint.heardVoice else { deliverRecording(active, status: "no-result"); return }
        guard let recognizer, SFSpeechRecognizer.authorizationStatus() == .authorized,
              recognizer.isAvailable else {
            deliverRecording(active, status: "unavailable")
            return
        }
        deliverRecording(active, status: "pending", assessmentPending: true)
        DispatchQueue.main.async { [weak self, weak active] in
            guard let self, let active, self.session === active else { return }
            self.recognize(active, with: recognizer)
        }
    }

    private func recognize(_ active: Session, with recognizer: SFSpeechRecognizer) {
        let request = SFSpeechURLRecognitionRequest(url: active.file)
        request.taskHint = .confirmation
        request.contextualStrings = active.target.isEmpty ? [] : [active.target]
        request.shouldReportPartialResults = true
        if recognizer.supportsOnDeviceRecognition { request.requiresOnDeviceRecognition = true }
        active.transcribeTask = recognizer.recognitionTask(with: request) { [weak self, weak active] result, error in
            DispatchQueue.main.async {
                guard let self, let active, self.session === active else { return }
                if let result {
                    if !result.bestTranscription.formattedString.isEmpty { active.partial = result }
                    if result.isFinal {
                        self.finishRecognition(active, result: active.partial, fallback: "no-result")
                        return
                    }
                }
                if error != nil { self.finishRecognition(active, result: active.partial, fallback: "unavailable") }
            }
        }
        let timeout = DispatchWorkItem { [weak self, weak active] in
            guard let self, let active, self.session === active else { return }
            self.finishRecognition(active, result: active.partial, fallback: "timeout")
        }
        active.recognitionTimeout = timeout
        DispatchQueue.main.asyncAfter(deadline: .now() + 2, execute: timeout)
    }

    private func finishRecognition(_ active: Session, result: SFSpeechRecognitionResult?, fallback: String) {
        var event: [String: Any] = [
            "id": active.id, "kind": "assessment", "heardVoice": active.endpoint.heardVoice,
            "recognitionStatus": result == nil ? fallback : "recognized"
        ]
        defer {
            cleanup(active)
            send(event)
        }
        guard let result else { return }
        let transcript = result.bestTranscription
        let confidences = transcript.segments.map(\.confidence).filter { $0.isFinite && $0 > 0 }
        if !confidences.isEmpty {
            event["confidence"] = confidences.reduce(0, +) / Float(confidences.count)
        }
        let best = transcript.formattedString
        let alternatives = result.transcriptions.lazy.map(\.formattedString)
            .filter { !$0.isEmpty && $0 != best }
            .prefix(2)
            .map { String($0.prefix(96)) }
        event["transcript"] = String(best.prefix(150))
        // The web bridge needs a concrete JSON array, not a lazy Swift collection.
        event["alternatives"] = Array(alternatives)
        event["provisional"] = !result.isFinal
    }

    func cancel(id: Int? = nil) {
        guard let active = session, id == nil || id == active.id else { return }
        cleanup(active)
        send(["id": active.id, "kind": "result", "cancelled": true])
    }

    private func releaseMicrophone(_ active: Session) {
        active.meter?.invalidate()
        active.meter = nil
        active.recording = false
        active.recorder?.stop()
        active.recorder = nil
        if active.audioPrepared {
            active.audioPrepared = false
            try? audio.setActive(false, options: [.notifyOthersOnDeactivation])
            configurePlayback()
        }
    }

    private func cleanup(_ active: Session) {
        session = nil
        releaseMicrophone(active)
        active.recognitionTimeout?.cancel()
        active.transcribeTask?.cancel()
        try? FileManager.default.removeItem(at: active.file)
    }

    private func sendError(_ active: Session, name: String) {
        cleanup(active)
        send(["id": active.id, "kind": "error", "name": name])
    }

    private func deliverRecording(_ active: Session, status: String, assessmentPending: Bool = false) {
        var result: [String: Any] = [
            "id": active.id, "kind": "result", "heardVoice": active.endpoint.heardVoice,
            "recognitionStatus": status, "stopReason": active.reason, "assessmentPending": assessmentPending
        ]
        if let recording = try? Data(contentsOf: active.file), recording.count <= 600_000 {
            result["audio"] = recording.base64EncodedString()
        }
        if !assessmentPending { cleanup(active) }
        send(result)
    }
}
