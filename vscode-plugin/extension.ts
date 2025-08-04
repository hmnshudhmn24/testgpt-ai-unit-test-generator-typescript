import * as vscode from 'vscode';
import { generateTestForFile } from '../server/openai';

export function activate(context: vscode.ExtensionContext) {
  const disposable = vscode.commands.registerCommand('extension.generateTest', async () => {
    const editor = vscode.window.activeTextEditor;
    if (editor) {
      const code = editor.document.getText();
      const test = await generateTestForFile(code);
      const doc = await vscode.workspace.openTextDocument({ content: test, language: 'typescript' });
      vscode.window.showTextDocument(doc);
    }
  });

  context.subscriptions.push(disposable);
}