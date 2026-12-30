// AWS Lambda 24/7 Uptime & Sitemap Watchdog (1M free invocations/month forever)
// Trigger: Amazon EventBridge Schedule -> rate(1 hour)

const TARGETS = [
  "https://www.tnndesigns.com/",
  "https://www.tnndesigns.com/sitemap.xml",
  "https://www.tnndesigns.com/llms.txt",
  "https://www.tnndesigns.com/services/wordpress-to-wix-studio-migration",
  "https://www.tnndesigns.com/services/nextjs-saas-development",
];

export const handler = async () => {
  const results = [];
  const failures = [];

  for (const url of TARGETS) {
    const start = Date.now();
    try {
      const res = await fetch(url, {
        method: "GET",
        signal: AbortSignal.timeout(8000),
        headers: { "User-Agent": "TNN-Watchdog-Lambda/1.0" },
      });
      const ms = Date.now() - start;
      const ok = res.status >= 200 && res.status < 400;
      results.push({ url, status: res.status, ms, ok });
      if (!ok) failures.push(`${url} returned HTTP ${res.status}`);
    } catch (err) {
      const ms = Date.now() - start;
      const msg = err instanceof Error ? err.message : "Unknown error";
      results.push({ url, status: 0, ms, ok: false, error: msg });
      failures.push(`${url} failed: ${msg}`);
    }
  }

  // Optional: send alert to Discord/Slack/Webhook if ALERT_WEBHOOK_URL env var is set
  if (failures.length > 0 && process.env.ALERT_WEBHOOK_URL) {
    await fetch(process.env.ALERT_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(5000),
      body: JSON.stringify({
        content: `🚨 **T & N Designs Watchdog Alert**\n${failures.join("\n")}`,
      }),
    }).catch(() => {});
  }

  console.log(JSON.stringify({ checkedAt: new Date().toISOString(), failures: failures.length, results }));

  return {
    statusCode: failures.length === 0 ? 200 : 500,
    body: JSON.stringify({ ok: failures.length === 0, failures, results }),
  };
};
