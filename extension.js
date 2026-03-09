const vscode = require('vscode');
const player = require('play-sound')();
const path = require('path');

function activate(context) {

    console.log("Terminal Error Sound Extension Activated");

    const diagnostics = vscode.languages.onDidChangeDiagnostics(() => {

        const allDiagnostics = vscode.languages.getDiagnostics();

        for (const [uri, diag] of allDiagnostics) {
            for (const d of diag) {

                if (d.severity === vscode.DiagnosticSeverity.Error) {

                    const soundPath = path.join(__dirname, 'ye-kya-ho-gaya.mp3');
                    player.play(soundPath, function (err) {
                        if (err) {
                            console.log(err);
                        }
                    });

                    return;
                }
            }
        }

    });

    context.subscriptions.push(diagnostics);
}

function deactivate() {}

module.exports = {
    activate,
    deactivate
};