import * as vscode from 'vscode';
import { getSceneHtml, getSceneWebviewOptions } from './sceneHtml';

/**
 * The Christmas Scene strip that lives in the bottom panel, next to the Terminal.
 * VS Code calls resolveWebviewView() whenever the strip becomes visible.
 */
export class ChristmasSceneViewProvider implements vscode.WebviewViewProvider {
  // Must match the view "id" in package.json.
  public static readonly viewId = 'christmas.sceneView';

  constructor(private readonly extensionUri: vscode.Uri) {}

  resolveWebviewView(webviewView: vscode.WebviewView): void {
    webviewView.webview.options = getSceneWebviewOptions(this.extensionUri);
    webviewView.webview.html = getSceneHtml(webviewView.webview, this.extensionUri);
  }
}
