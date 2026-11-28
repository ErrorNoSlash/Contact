/*fills the who? and links? panels: the portrait card from the page, and a row per link from links.js.
  opening and closing them is popup.js*/

// a link row: number, name, address and the GO button
function linkRow(link, index) {
    const row = linkElement(link, "link-row");
    const linkText = document.createElement("span");
    linkText.append(textElement("b", link.label, "link-name"), textElement("small", link.display, "link-url"));
    row.append(textElement("span", String(index + 1).padStart(2, "0"), "link-number"), linkText, textElement("span", "GO \u2197", "link-go"));
    return row;
}

/* who? gets a copy of the portrait card (only on the home page), links? a row per link */
const whoPanelBody = document.querySelector("#panel-who .panel-body");
if (whoPanelBody) {
    whoPanelBody.append(...[...document.querySelectorAll(".profile img, .profile .profile-info")].map(function (element) {
        return element.cloneNode(true);
    }));
}
document.querySelector("#panel-links .panel-body").append(...links.map(linkRow));
