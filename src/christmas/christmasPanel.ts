import * as vscode from 'vscode';
import { getSceneHtml, getSceneWebviewOptions } from './sceneHtml';

/**
 * The big "Christmas Scene" tab, opened beside your code with the
 * "Christmas: Open Christmas Scene" command.
 */
export class ChristmasPanel {
  public static readonly viewType = 'christmas.scene';

  // We only ever want ONE Christmas Scene tab open, so we remember it here.
  private static current: ChristmasPanel | undefined;

  private readonly panel: vscode.WebviewPanel;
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
      getSceneWebviewOptions(extensionUri)
    );

    ChristmasPanel.current = new ChristmasPanel(panel, extensionUri);
  }

  private constructor(panel: vscode.WebviewPanel, extensionUri: vscode.Uri) {
    this.panel = panel;
    this.panel.webview.html = getSceneHtml(panel.webview, extensionUri);

    // When the user closes the tab, forget it so the command can open a fresh one.
    this.panel.onDidDispose(() => this.dispose(), null, this.disposables);
  }

  private dispose() {
    ChristmasPanel.current = undefined;
    while (this.disposables.length) {
      this.disposables.pop()?.dispose();
    }
  }
}
