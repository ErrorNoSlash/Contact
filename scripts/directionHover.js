/*text links roll, link rows and the mail buttons fill from the side the mouse comes in*/
document.querySelectorAll(".nav-logo, .footer-foot a").forEach(function (link) {
    const view = document.createElement("span");
    const label = document.createElement("span");
    view.className = "roll";
    label.textContent = link.textContent;
    view.append(label);
    link.replaceChildren(view);

    link.addEventListener("pointerenter", function (e) {
        const box = link.getBoundingClientRect();
        link.style.setProperty("--roll", e.clientY < box.top + box.height / 2 ? 1 : -1);
    });
});

document.querySelectorAll(".link-row, .direct-mail .button").forEach(function (row) {
    ["pointerenter", "pointerleave"].forEach(function (type) {
        row.addEventListener(type, function (e) {
            const box = row.getBoundingClientRect();
            row.style.setProperty("--edge", e.clientY < box.top + box.height / 2 ? "top" : "bottom");
        });
    });
});
