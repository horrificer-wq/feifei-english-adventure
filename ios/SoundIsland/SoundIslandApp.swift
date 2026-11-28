import SwiftUI
import UIKit
import WebKit

@main
struct SoundIslandApp: App {
    var body: some Scene {
        WindowGroup {
            GameView()
                .background(Color(red: 1, green: 0.976, blue: 0.914).ignoresSafeArea())
                .preferredColorScheme(.light)
        }
    }
}

private struct GameView: UIViewControllerRepresentable {
    func makeUIViewController(context: Context) -> GameController { GameController() }
    func updateUIViewController(_ controller: GameController, context: Context) {}
}

private final class MessageRelay: NSObject, WKScriptMessageHandler {
    weak var target: GameController?

    init(target: GameController) { self.target = target }

    @MainActor
    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
        target?.didReceive(message)
    }
}

@MainActor
private final class GameController: UIViewController, WKNavigationDelegate {
    private static let progressKey = "soundIsland.progress.v2"
    private let paper = UIColor(red: 1, green: 0.976, blue: 0.914, alpha: 1)
    private let gameDirectory = Bundle.main.resourceURL?.appendingPathComponent("Game", isDirectory: true)
    private var web: WKWebView?
    private var recovery: UIView?
    private lazy var capture = GameCapture { [weak self] event in self?.send(event) }

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = paper
        capture.configurePlayback()
        NotificationCenter.default.addObserver(self, selector: #selector(gameDidBackground),
                                               name: UIApplication.didEnterBackgroundNotification, object: nil)
        buildGameView()
    }

    private func buildGameView() {
        guard let gameDirectory else { showRecovery(); return }
        let entry = gameDirectory.appendingPathComponent("index.html")
        guard FileManager.default.fileExists(atPath: entry.path) else { showRecovery(); return }
        capture.cancel()
        web?.removeFromSuperview()
        recovery?.removeFromSuperview()
        let configuration = WKWebViewConfiguration()
        configuration.allowsInlineMediaPlayback = true
        configuration.mediaTypesRequiringUserActionForPlayback = []
        configuration.userContentController.add(MessageRelay(target: self), name: "soundIsland")
        let saved = UserDefaults.standard.string(forKey: Self.progressKey)
        let payload: [String: Any] = [
            "savedProgress": saved.map { $0 as Any } ?? NSNull(),
            "hasRecognition": capture.supportsRecognition
        ]
        let bytes = (try? JSONSerialization.data(withJSONObject: payload)) ?? Data("{}".utf8)
        let json = String(decoding: bytes, as: UTF8.self)
        let script = """
            (() => {
                const state = \(json);
                state.post = message => window.webkit.messageHandlers.soundIsland.postMessage(message);
                Object.defineProperty(window, 'SoundIslandNative', { value: Object.freeze(state) });
            })();
            """
        configuration.userContentController.addUserScript(WKUserScript(source: script, injectionTime: .atDocumentStart,
                                                                       forMainFrameOnly: true))
        let page = WKWebView(frame: .zero, configuration: configuration)
        page.backgroundColor = paper
        page.isOpaque = false
        page.navigationDelegate = self
        page.scrollView.contentInsetAdjustmentBehavior = .never
        page.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(page)
        let safe = view.safeAreaLayoutGuide
        NSLayoutConstraint.activate([
            page.leadingAnchor.constraint(equalTo: safe.leadingAnchor),
            page.trailingAnchor.constraint(equalTo: safe.trailingAnchor),
            page.topAnchor.constraint(equalTo: safe.topAnchor),
            page.bottomAnchor.constraint(equalTo: safe.bottomAnchor)
        ])
        web = page
        page.loadFileURL(entry, allowingReadAccessTo: gameDirectory)
    }

    @objc private func gameDidBackground() { capture.cancel() }

    fileprivate func didReceive(_ message: WKScriptMessage) {
        guard message.frameInfo.isMainFrame, message.webView === web,
              contains(message.frameInfo.request.url), let body = message.body as? [String: Any],
              let command = body["command"] as? String else { return }
        if command == "saveProgress", let value = body["value"] as? String, value.utf8.count < 128_000,
           let data = value.data(using: .utf8),
           (try? JSONSerialization.jsonObject(with: data)) is [String: Any] {
            UserDefaults.standard.set(value, forKey: Self.progressKey)
            return
        }
        guard let id = body["id"] as? Int, id > 0 else { return }
        let recognition = body["recognition"] as? Bool ?? false
        switch command {
        case "startCapture":
            let target = body["target"] as? String ?? ""
            capture.start(id: id, wantsRecognition: recognition, target: String(target.prefix(40)))
        case "stopCapture": capture.stop(id: id, wantsRecognition: recognition)
        case "cancelCapture": capture.cancel(id: id)
        default: break
        }
    }

    private func send(_ event: [String: Any]) {
        // Foundation can raise an Objective-C exception for values outside JSON.
        guard let web, JSONSerialization.isValidJSONObject(event),
              let data = try? JSONSerialization.data(withJSONObject: event) else { return }
        let json = String(decoding: data, as: UTF8.self)
        web.evaluateJavaScript("window.soundIslandCaptureEvent?.(\(json))", completionHandler: nil)
    }

    private func contains(_ url: URL?) -> Bool {
        guard let url, url.isFileURL, let gameDirectory else { return false }
        return url.standardizedFileURL.path.hasPrefix(gameDirectory.standardizedFileURL.path + "/")
    }

    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        decisionHandler(action.targetFrame?.isMainFrame == true && contains(action.request.url) ? .allow : .cancel)
    }

    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) { showRecovery() }
    func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) { showRecovery() }
    func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
        showRecovery()
    }

    private func showRecovery() {
        capture.cancel()
        web?.removeFromSuperview()
        guard recovery == nil else { return }
        let title = UILabel()
        title.text = "声音岛暂时没打开"
        title.font = .preferredFont(forTextStyle: .title2)
        title.textColor = UIColor(red: 0.094, green: 0.243, blue: 0.212, alpha: 1)
        let retry = UIButton(type: .system)
        retry.setTitle("重新打开", for: .normal)
        retry.addAction(UIAction { [weak self] _ in self?.buildGameView() }, for: .touchUpInside)
        let stack = UIStackView(arrangedSubviews: [title, retry])
        stack.axis = .vertical
        stack.spacing = 18
        stack.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(stack)
        NSLayoutConstraint.activate([
            stack.centerXAnchor.constraint(equalTo: view.centerXAnchor),
            stack.centerYAnchor.constraint(equalTo: view.centerYAnchor)
        ])
        recovery = stack
    }
}
