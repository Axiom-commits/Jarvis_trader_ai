
const Jarvis = {
  balance: 10000,
  positions: [],
  history: [],

  analyse(price, previousPrice) {
    if (price > previousPrice) {
      return "BUY";
    }
    if (price < previousPrice) {
      return "SELL";
    }
    return "WAIT";
  },

  calculateRisk(balance, riskPercent = 1) {
    return balance * (riskPercent / 100);
  },

  createTrade(direction, entry, stopLoss, takeProfit, lotSize = 0.01) {
    if (!["BUY", "SELL"].includes(direction)) {
      throw new Error("Invalid trade direction");
    }

    if (![entry, stopLoss, takeProfit, lotSize].every(Number.isFinite) ||
        entry <= 0 || lotSize <= 0) {
      throw new Error("Invalid trade values");
    }

    if (direction === "BUY" &&
        !(stopLoss < entry && takeProfit > entry)) {
      throw new Error("BUY requires SL below entry and TP above entry");
    }

    if (direction === "SELL" &&
        !(stopLoss > entry && takeProfit < entry)) {
      throw new Error("SELL requires SL above entry and TP below entry");
    }

    const trade = {
      id: Date.now(),
      direction,
      entry,
      stopLoss,
      takeProfit,
      lotSize,
      status: "AWAITING_APPROVAL",
      createdAt: new Date().toISOString()
    };

    this.positions.push(trade);
    return trade;
  },

  approveTrade(id) {
    const trade = this.positions.find(t => t.id === id);

    if (!trade || trade.status !== "AWAITING_APPROVAL") {
      throw new Error("Trade not awaiting approval");
    }

    trade.status = "SIMULATED_OPEN";
    return trade;
  },

  rejectTrade(id) {
    const trade = this.positions.find(t => t.id === id);

    if (!trade || trade.status !== "AWAITING_APPROVAL") {
      throw new Error("Trade not awaiting approval");
    }

    trade.status = "REJECTED";
    return trade;
  }
};

window.Jarvis = Jarvis;

console.log("JARVIS Trading Engine loaded.");
