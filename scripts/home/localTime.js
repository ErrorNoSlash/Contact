/*my local time, how far it is from yours, and the hours of my day as squares*/
const localTime = document.querySelector("#local-time");
const localPart = document.querySelector("#local-part");
const localAhead = document.querySelector("#local-ahead");
const localDay = document.querySelector("#local-day");
const localZone = "Europe/Brussels";
const localFormat = new Intl.DateTimeFormat("en-GB", { timeZone: localZone, year: "numeric", month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });

for (let hour = 0; hour < 24; hour++) localDay.append(document.createElement("span"));

// how many hours my clock is ahead of the one of the visitor
function hoursAhead(now, parts) {
    const mine = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute);
    const yours = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours(), now.getMinutes());
    return Math.round((mine - yours) / 900000) / 4;
}

// writes the time and fills the day up to now
function showLocalTime() {
    const now = new Date();
    const parts = Object.fromEntries(localFormat.formatToParts(now).map(function (part) { return [part.type, Number(part.value)]; }));
    const ahead = hoursAhead(now, parts), hours = Math.abs(ahead);
    localTime.textContent = `${String(parts.hour).padStart(2, "0")}:${String(parts.minute).padStart(2, "0")}`;
    localPart.textContent = ["night", "morning", "afternoon", "evening"][Math.floor(parts.hour / 6)] + " in belgium";
    localAhead.textContent = ahead === 0 ? "same time as you" : `${hours} hour${hours === 1 ? "" : "s"} ${ahead > 0 ? "ahead of" : "behind"} you`;
    [...localDay.children].forEach(function (square, hour) { square.classList.toggle("is-past", hour <= parts.hour); });
}

// again when the next minute starts
function tickLocalTime() {
    showLocalTime();
    setTimeout(tickLocalTime, 60000 - Date.now() % 60000 + 50);
}

tickLocalTime();
document.addEventListener("visibilitychange", function () { if (!document.hidden) showLocalTime(); });
