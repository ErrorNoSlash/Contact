/*every link, used by the shell and the links panel (the big list in index.html is separate), and the
  small helpers both use to show them*/
const links = [
    { name: "website", label: "Website", display: "hello.errornoslash.be", url: "https://hello.errornoslash.be/" },
    { name: "blog", label: "Blog", display: "blog.errornoslash.be", url: "https://blog.errornoslash.be/" },
    { name: "github", label: "GitHub", display: "github.com/ErrorNoSlash", url: "https://github.com/ErrorNoSlash" },
    { name: "gitlab", label: "GitLab", display: "gitlab.com/ErrorN0Slash", url: "https://gitlab.com/ErrorN0Slash/" },
    { name: "mastodon", label: "Mastodon", display: "@slashy@mastodon.social", url: "https://mastodon.social/@slashy" },
    { name: "mail", label: "Mail", display: "dias.stas@pm.me", url: "mailto:dias.stas@pm.me" }
];

// mail links open the mail app instead of a new tab
function isMailLink(url) {
    return url.startsWith("mailto:");
}

// an element with a class and its text (always as text, never read as html)
function textElement(tagName, text, className) {
    const element = document.createElement(tagName);
    element.className = className;
    element.textContent = text;
    return element;
}

// a link to one of the addresses above: other sites open in a new tab, mail opens the mail app
function linkElement(link, className) {
    const element = document.createElement("a");
    element.className = className;
    element.href = link.url;
    if (!isMailLink(link.url)) {
        element.target = "_blank";
        element.rel = "noopener";
    }
    return element;
}
