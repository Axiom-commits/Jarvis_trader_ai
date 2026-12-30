// JARVIS TRADER AI v0.1 — educational simulation only.
// No broker connection, live prices, account access, or order execution.

const logList = document.getElementById("log");
const toastEl = document.getElementById("toast");

function log(message) {
  const item = document.createElement("li");
  item.innerHTML = '<span class="log-dot"></span><span></span><time>Now</time>';
  item.querySelector("span:nth-child(2)").textContent = message;
  logList.prepend(item);
}
function toast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  setTimeout(() => toastEl.classList.remove("show"), 2400);
}

document.getElementById("analyseBtn").addEventListener("click", () => {
  const pair = document.getElementById("pair").value;
  const timeframe = document.getElementById("timeframe").value;
  // Deliberately illustrative, not calculated from market data.
  const examples = [
    ["WAIT", "No reliable live market feed is connected. Wait for verified price data and confirmation."],
    ["BUY WATCH", "Illustrative bullish setup only. This is not a real entry signal."],
    ["SELL WATCH", "Illustrative bearish setup only. This is not a real entry signal."]
  ];
  const pick = examples[Math.floor(Math.random() * examples.length)];
  document.getElementById("signal").textContent = pick[0];
  document.getElementById("signalText").textContent = `${pair} · ${timeframe}: ${pick[1]}`;
  log(`Sample analysis generated for ${pair} (${timeframe}).`);
});

document.getElementById("safetyBtn").addEventListener("click", () => {
  toast("Safety: simulation only; no real orders; never share broker passwords or API secrets.");
  log("Safety rules opened.");
});

document.getElementById("clearLog").addEventListener("click", () => {
  logList.innerHTML = "";
  log("Activity log cleared.");
});
