import * as vscode from 'vscode';
import { ChristmasPanel } from './christmas/christmasPanel';

// VS Code calls this once, the first time our extension is needed
// (for example, when the user runs one of our commands).
export function activate(context: vscode.ExtensionContext) {
  const openScene = vscode.commands.registerCommand('christmas.openScene', () => {
    ChristmasPanel.createOrShow(context.extensionUri);
  });

  // Adding it to subscriptions lets VS Code clean it up when the extension stops.
  context.subscriptions.push(openScene);
}

// VS Code calls this when the extension is turned off. Nothing to clean up yet.
export function deactivate() {}
