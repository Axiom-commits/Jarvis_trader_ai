# JARVIS TRADER AI — Version 0.1

A phone-friendly starter dashboard for learning and planning a forex assistant.

## Important limitations
- This is a front-end prototype only.
- Prices and balance are sample values, not live market/account data.
- The signal button generates illustrative messages; it does not analyse a real market.
- It does not connect to FXPro, MetaTrader, or any broker.
- It cannot place, modify, or close trades.
- Do not enter broker passwords, API keys, or account credentials into this project.

## Open on Android
1. Extract the ZIP on your phone.
2. Open `index.html` in a browser, or upload the files to a GitHub repository.
3. For GitHub Pages: open repository Settings → Pages → deploy from branch → select `main` and `/ (root)` → Save.
4. Open the Pages URL GitHub provides.

## Files
- `index.html` — dashboard structure
- `style.css` — mobile-friendly appearance
- `app.js` — sample interactions

## Next development stage
Add a trusted market-data source and a separate demo-only broker integration. Before any real account integration, implement server-side credential storage, explicit per-order approval, trade-size limits, loss limits, duplicate-order protection, and a reliable emergency disable mechanism. Never put secret credentials in browser JavaScript or a public GitHub repository.
