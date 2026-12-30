# T & N Designs — Free AWS Amplify Hub (Tools + Lab + Previews + Watchdog)

This folder gives you **all 4 free AWS Amplify & Lambda use cases** at **\$0/month**:

1. **Free SEO & Migration Micro-Tools** (`public/index.html` — Tabs 1–3: 301 Redirect CSV Generator, `llms.txt` Generator, Migration Cost Estimator)
2. **Interactive Engineering Lab** (`public/index.html` — Tab 4: Live Velo Freight Calculator & Apex27 Property Filter)
3. **Automatic Branch Previews** (`amplify.yml` — every Git branch gets a live staging URL on AWS Amplify)
4. **24/7 Uptime & Sitemap Watchdog** (`watchdog/index.mjs` — AWS Lambda Free Tier: 1M free requests/month forever)

## Deploy to AWS Amplify in 2 Minutes
1. In the **AWS Console**, search for **AWS Amplify** → **Create new app** → Connect your GitHub repo (`kingpin147/T-and-N-Designs`).
2. Check **"My app is a monorepo"** and enter root directory: `aws-amplify-hub`.
3. Click **Save and deploy** — Amplify auto-detects `amplify.yml` and deploys in ~15 seconds.
4. *(Optional)* Under **Domain management**, connect `tools.tnndesigns.com` or `lab.tnndesigns.com` (free SSL included).

## Deploy the Free 24/7 Watchdog Lambda
1. In AWS Console, open **AWS Lambda** → **Create function** (`Node.js 20.x`, name: `tnn-uptime-watchdog`).
2. Paste `watchdog/index.mjs` into the code editor and click **Deploy**.
3. Click **Add trigger** → **EventBridge (CloudWatch Events)** → Create new rule → Schedule expression: `rate(1 hour)`.
4. *(Optional)* Add an environment variable `ALERT_WEBHOOK_URL` (Discord/Slack webhook) to receive instant downtime alerts.
