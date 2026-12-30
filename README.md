# pickmyfund.com site

Static site for PickMyFund, hosted on Netlify. The Insights page reads `site/data.json`,
which a GitHub Action refreshes twice a day on weekdays.

## How it works
- `site/` is what Netlify publishes (`index.html`, `insights.html`, `data.json`).
- `.github/workflows/update-data.yml` runs `scripts/update_data.py` at 12:30 pm and 7:30 pm IST,
  Monday to Friday. `netlify/functions/refresh-market-data.mjs` starts it, using the `GITHUB_TOKEN`
  set in Netlify. If that token expires, updates stop until it is replaced.
- If prices changed it commits `site/data.json` with `[skip netlify]`, so Netlify does not redeploy.
  The Insights page reads that file from GitHub and falls back to the copy published with the site.
  This needs the repository to stay public.
- `data/nifty500.csv` and `data/nifty50.csv` are the constituent lists used for breadth and movers.
  Update them when NSE rebalances the indices (March and September).

## Run it yourself
- GitHub → Actions → "Update market data" → **Run workflow** refreshes the data immediately.
- Locally: `pip install -r scripts/requirements.txt && python scripts/update_data.py`

## Notes
- Data comes from Yahoo Finance through the `yfinance` library: free and unofficial, prices can be
  delayed by up to 15 minutes, and Yahoo's terms limit commercial use. For the public launch, switch
  `update_data.py` to a licensed feed (NSE or a data vendor); the page itself won't need changes.
- If a symbol fails, the script keeps its previous value and logs a warning in the Action run.
