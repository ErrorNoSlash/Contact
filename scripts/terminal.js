/*controls the terminal on shell.html*/
const terminalLog = document.querySelector("#terminal-log");
const terminalInput = document.querySelector("#terminal-input");

const commandHistory = [];
let commandHistoryIndex = 0;

function scrollLogToBottom() {
    terminalLog.scrollTop = terminalLog.scrollHeight;
}

function printLine(text, className) {
    printRow(textElement("div", text, className || ""));
}

// adds a row of cells to the log
function printRow(row, ...cells) {
    row.append(...cells);
    terminalLog.append(row);
    scrollLogToBottom();
}

function printError(message, tip) {
    printRow(textElement("div", "", "terminal-row terminal-error"),
        textElement("span", "error", "terminal-badge"), textElement("span", message, "terminal-message"),
        ...(tip ? [textElement("span", tip, "terminal-tip")] : []));
}

function printHelpRow(command) {
    printRow(textElement("div", "", "terminal-row terminal-help"),
        textElement("span", command.usage, "terminal-usage"), textElement("span", command.about, "terminal-about"));
}

function printLinkRow(number, link) {
    printRow(linkElement(link, "terminal-row terminal-link"),
        textElement("span", number, "terminal-number"), textElement("span", link.name, "terminal-name"),
        textElement("span", link.display, "terminal-address"));
}

function openLink(url) {
    if (isMailLink(url)) {
        window.location.href = url;
        // nothing opened (no mail app)? mailHint.js offers mail.html
        watchMailOpen();
    }
    else window.open(url, "_blank", "noopener");
}

const commands = {
    help: {
        usage: "help",
        about: "show this list",
        run: function () {
            printLine("commands", "terminal-note");
            Object.values(commands).forEach(printHelpRow);
        }
    },
    ls: {
        usage: "ls",
        about: "list every link (click or tap one to open it)",
        run: function () {
            printLine("links - click or tap one to open it", "terminal-note");
            links.forEach(function (link, index) {
                printLinkRow(index + 1, link);
            });
        }
    },
    open: {
        usage: "open <n|name>",
        about: "open a link by number or name, e.g. open 2 or open github",
        run: function (argument) {
            if (!argument) return printError("open: which link?", "try open 2 or open github, or type ls to see them");

            const link = links[parseInt(argument, 10) - 1] || links.find(function (item) { return item.name === argument; });
            if (!link) return printError(`open: no link called '${argument}'`, "type ls to see them");

            printLine(`opening ${link.name} ...`);
            openLink(link.url);
        }
    },
    whoami: {
        usage: "whoami",
        about: "who runs this page",
        run: function () {
            printLine("dias stas - studying & writing code");
        }
    },
    home: {
        usage: "home",
        about: "go back to the contact page",
        run: function () {
            printLine("going home ...");
            goToPage("index.html");
        }
    },
    clear: {
        usage: "clear",
        about: "clear the screen",
        run: function () {
            terminalLog.replaceChildren();
        }
    }
};

function runCommand(text) {
    const [commandName, ...argumentWords] = text.trim().split(/\s+/);
    if (!commandName) return;

    const commandKey = commandName.toLowerCase();
    if (!Object.hasOwn(commands, commandKey)) {
        return printError(`${commandName}: command not found`, "type help to see what you can do");
    }
    commands[commandKey].run(argumentWords.join(" ").toLowerCase());
}

terminalInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        const text = terminalInput.value;
        printLine(`$ ${text}`, "terminal-command");
        if (text.trim()) commandHistory.push(text);
        commandHistoryIndex = commandHistory.length;
        terminalInput.value = "";
        runCommand(text);
    } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (commandHistoryIndex > 0) terminalInput.value = commandHistory[--commandHistoryIndex];
    } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (commandHistoryIndex < commandHistory.length - 1) {
            terminalInput.value = commandHistory[++commandHistoryIndex];
        } else {
            commandHistoryIndex = commandHistory.length;
            terminalInput.value = "";
        }
    }
});

printLine("welcome - type help to see what you can do");

// on a phone the keyboard would cover the page, so only focus the input where there is a mouse
if (window.matchMedia("(hover: hover)").matches) terminalInput.focus();
