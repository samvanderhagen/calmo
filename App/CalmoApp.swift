import SwiftUI
import WebKit

@main
struct CalmoApp: App {
    var body: some Scene {
        WindowGroup {
            TabView {
                Site(url: "https://www.instagram.com/")
                    .tabItem { Label("Instagram", systemImage: "camera") }
                Site(url: "https://m.youtube.com/")
                    .tabItem { Label("YouTube", systemImage: "play.rectangle") }
            }
        }
    }
}

struct Site: UIViewRepresentable {
    let url: String

    func makeCoordinator() -> Coordinator { Coordinator() }

    func makeUIView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        config.allowsInlineMediaPlayback = true
        // Never run without the blocker: crash at launch if the script is missing.
        let file = Bundle.main.url(forResource: "calmo.user", withExtension: "js")!
        let source = try! String(contentsOf: file, encoding: .utf8)
        config.userContentController.addUserScript(
            WKUserScript(source: source, injectionTime: .atDocumentStart, forMainFrameOnly: true))

        let view = WKWebView(frame: .zero, configuration: config)
        view.customUserAgent = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1"
        view.allowsBackForwardNavigationGestures = true
        view.navigationDelegate = context.coordinator
        view.uiDelegate = context.coordinator
        view.load(URLRequest(url: URL(string: url)!))
        return view
    }

    func updateUIView(_ view: WKWebView, context: Context) {}

    final class Coordinator: NSObject, WKNavigationDelegate, WKUIDelegate {
        func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                     decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
            let scheme = action.request.url?.scheme ?? ""
            guard ["https", "http", "about", "blob", "data"].contains(scheme) else {
                decisionHandler(.cancel) // instagram:// and youtube:// would open the real apps
                return
            }
            // allow + 2 = load here instead of handing the link to the installed app
            let stay = WKNavigationActionPolicy(rawValue: WKNavigationActionPolicy.allow.rawValue + 2)
            decisionHandler(stay ?? .allow)
        }

        func webView(_ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration,
                     for action: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
            webView.load(action.request) // new-window links open in the same tab
            return nil
        }
    }
}
