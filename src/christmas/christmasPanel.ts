import * as vscode from 'vscode';

/**
 * The "Christmas Scene" tab: a Webview (a small web page inside VS Code)
 * that shows our animated night sky, snow, and later Santa, the forest and the tree.
 */
export class ChristmasPanel {
  public static readonly viewType = 'christmas.scene';

  // We only ever want ONE Christmas Scene tab open, so we remember it here.
  private static current: ChristmasPanel | undefined;

  private readonly panel: vscode.WebviewPanel;
  private readonly extensionUri: vscode.Uri;
  private readonly disposables: vscode.Disposable[] = [];

  /** Opens the Christmas Scene, or brings it to the front if it is already open. */
  public static createOrShow(extensionUri: vscode.Uri) {
    if (ChristmasPanel.current) {
      ChristmasPanel.current.panel.reveal(undefined, true);
      return;
    }

    const panel = vscode.window.createWebviewPanel(
      ChristmasPanel.viewType,
      '🎄 Christmas Scene',
      // Open beside your code, and keep the keyboard focus in your code editor.
      { viewColumn: vscode.ViewColumn.Beside, preserveFocus: true },
      {
        enableScripts: true,
        // The page may only load files from our "media" folder (safer).
        localResourceRoots: [vscode.Uri.joinPath(extensionUri, 'media')],
      }
    );

    ChristmasPanel.current = new ChristmasPanel(panel, extensionUri);
  }

  private constructor(panel: vscode.WebviewPanel, extensionUri: vscode.Uri) {
    this.panel = panel;
    this.extensionUri = extensionUri;

    this.panel.webview.html = this.getHtml();

    // When the user closes the tab, forget it so the command can open a fresh one.
    this.panel.onDidDispose(() => this.dispose(), null, this.disposables);
  }

  private dispose() {
    ChristmasPanel.current = undefined;
    while (this.disposables.length) {
      this.disposables.pop()?.dispose();
    }
  }

  /** Builds the web page shown inside the tab. */
  private getHtml(): string {
    const webview = this.panel.webview;
    const mediaUri = (file: string) =>
      webview.asWebviewUri(vscode.Uri.joinPath(this.extensionUri, 'media', file));

    const styleUri = mediaUri('scene.css');
    const scriptUri = mediaUri('scene.js');
    const nonce = getNonce();

    // The Content-Security-Policy says exactly what the page is allowed to load.
    // Only our own CSS/images and our one script (identified by the nonce) may run.
    return /* html */ `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="Content-Security-Policy"
        content="default-src 'none'; style-src ${webview.cspSource}; img-src ${webview.cspSource}; script-src 'nonce-${nonce}';">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="stylesheet" href="${styleUri}">
  <title>Christmas Scene</title>
</head>
<body>
  <main class="scene" aria-label="Animated Christmas night scene">
    <!-- Layer 1: twinkling stars in the night sky -->
    <div id="sky" class="layer"></div>

    <!-- Later steps: Santa & reindeer, the forest, gingerbread house, snowman, tree, holly -->

    <!-- Top layer: falling snow -->
    <div id="snow" class="layer"></div>
  </main>

  <script nonce="${nonce}" src="${scriptUri}"></script>
</body>
</html>`;
  }
}

/** A random one-time code that lets only OUR script run inside the page. */
function getNonce(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let text = '';
  for (let i = 0; i < 32; i++) {
    text += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return text;
}
