import Foundation

struct VoiceEndpoint {
    private(set) var heardVoice = false
    private var roomLevel: Float?
    private var speechLevel: Float = -60
    private var activeDuration: TimeInterval = 0
    private var activeLevel: Float = -60
    private var lastSample: TimeInterval
    private var lastVoice: TimeInterval?

    init(startedAt: TimeInterval) {
        lastSample = startedAt
    }

    mutating func sample(decibels: Float, at now: TimeInterval) -> Bool {
        let interval = max(0, min(0.08, now - lastSample))
        lastSample = now
        let power = decibels.isFinite ? decibels : -80
        let floor = roomLevel ?? Self.roomPower(power)
        roomLevel = floor
        let threshold = heardVoice ? max(-57, floor + 5, speechLevel - 12) : max(-56, floor + 7)
        if power >= threshold {
            activeLevel = activeDuration == 0 ? power : activeLevel + (power - activeLevel) * 0.35
            activeDuration += interval
            // Two meter frames distinguish a short syllable from a tap or click.
            if activeDuration >= 0.075 {
                lastVoice = now
                speechLevel = heardVoice ? speechLevel + (activeLevel - speechLevel) * 0.2 : activeLevel
                heardVoice = true
            }
        } else {
            activeDuration = 0
            // Learn the room before the word, without treating its softer ending as background.
            if !heardVoice {
                let ambient = Self.roomPower(power)
                roomLevel = floor + (ambient - floor) * (ambient < floor ? 0.45 : 0.08)
            }
        }
        guard let lastVoice else { return false }
        return activeDuration == 0 && now - lastVoice >= 0.85
    }

    private static func roomPower(_ power: Float) -> Float {
        min(-26, max(-65, power))
    }
}
