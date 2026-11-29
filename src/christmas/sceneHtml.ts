import * as vscode from 'vscode';

/**
 * Builds the Christmas Scene web page.
 * Shared by the big "Christmas Scene" tab and the strip in the bottom panel,
 * so both always look the same.
 */
export function getSceneHtml(webview: vscode.Webview, extensionUri: vscode.Uri): string {
  const mediaUri = (file: string) =>
    webview.asWebviewUri(vscode.Uri.joinPath(extensionUri, 'media', file));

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
  <link rel="stylesheet" href="${mediaUri('scene.css')}">
  <title>Christmas Scene</title>
</head>
<body>
  <main class="scene" aria-label="Animated Christmas night scene">
    <!-- Layer 1: twinkling stars in the night sky -->
    <div id="sky" class="layer"></div>

    <!-- Layer 2: Santa's sleigh and reindeer flying across the top -->
    <div class="flight" aria-hidden="true">
      <div class="flight__bob">
        <!-- Golden sparkle trail behind Santa (filled in by scene.js) -->
        <div id="trail" class="trail"></div>
        <img class="sleigh" src="${mediaUri('santa.svg')}" alt="">
        <span class="reins"></span>
        <img class="reindeer reindeer--back" src="${mediaUri('reindeer.svg')}" alt="">
        <img class="reindeer reindeer--front" src="${mediaUri('reindeer.svg')}" alt="">
      </div>
    </div>

    <!-- Layer 3: the snowy ground. Everything here stays still; only the tree lights glow. -->
    <div class="ground" aria-hidden="true">
      <img class="forest" src="${mediaUri('forest.svg')}" alt="">
      <img class="house" src="${mediaUri('gingerbread-house.svg')}" alt="">
      <img class="snowman" src="${mediaUri('snowman.svg')}" alt="">
      <img class="tree" src="${mediaUri('christmas-tree.svg')}" alt="">
    </div>

    <!-- Holly in the top-right corner -->
    <img class="holly" src="${mediaUri('holly.svg')}" alt="">

    <!-- Top layer: falling snow -->
    <div id="snow" class="layer"></div>
  </main>

  <script nonce="${nonce}" src="${mediaUri('scene.js')}"></script>
</body>
</html>`;
}

/** The webview options both the tab and the panel strip need. */
export function getSceneWebviewOptions(extensionUri: vscode.Uri): vscode.WebviewOptions {
  return {
    enableScripts: true,
    // The page may only load files from our "media" folder (safer).
    localResourceRoots: [vscode.Uri.joinPath(extensionUri, 'media')],
  };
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
