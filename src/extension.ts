import * as vscode from 'vscode';
import { ChristmasPanel } from './christmas/christmasPanel';
import { ChristmasSceneViewProvider } from './christmas/christmasView';

// VS Code calls this once, shortly after it finishes starting up
// (see "activationEvents" in package.json).
export function activate(context: vscode.ExtensionContext) {
  // 1. The Christmas Scene strip in the bottom panel.
  context.subscriptions.push(
    vscode.window.registerWebviewViewProvider(
      ChristmasSceneViewProvider.viewId,
      new ChristmasSceneViewProvider(context.extensionUri)
    )
  );

  // 2. Command: open the big Christmas Scene tab beside your code.
  context.subscriptions.push(
    vscode.commands.registerCommand('christmas.openScene', () => {
      ChristmasPanel.createOrShow(context.extensionUri);
    })
  );

  // 3. Command: show the Christmas Scene in the bottom panel.
  context.subscriptions.push(
    vscode.commands.registerCommand('christmas.showPanelScene', () => showPanelScene())
  );

  // 4. Show the bottom-panel scene automatically when VS Code starts (can be turned off in Settings).
  const showOnStartup = vscode.workspace
    .getConfiguration('christmas')
    .get<boolean>('showSceneOnStartup', true);
  if (showOnStartup) {
    showPanelScene();
  }
}

/** Opens the bottom panel on the Christmas Scene, then puts the cursor back in your code. */
async function showPanelScene() {
  await vscode.commands.executeCommand(`${ChristmasSceneViewProvider.viewId}.focus`);
  await vscode.commands.executeCommand('workbench.action.focusActiveEditorGroup');
}

// VS Code calls this when the extension is turned off. Nothing to clean up.
export function deactivate() {}
