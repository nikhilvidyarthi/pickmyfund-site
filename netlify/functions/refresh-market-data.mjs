// Netlify scheduled function: starts the "Update market data" GitHub Action every 30 minutes
// on weekdays, 8:30 am to 5:00 pm IST. GitHub's own schedule is best-effort and often runs
// hours late, which left the Insights page showing an old close; this trigger is on time.
// Needs one environment variable in Netlify: GITHUB_TOKEN, a fine-grained token for
// nikhilvidyarthi/pickmyfund-site with "Actions: Read and write" permission.
export default async () => {
  const token = Netlify.env.get("GITHUB_TOKEN");
  if (!token) {
    console.log("GITHUB_TOKEN is not set; skipping");
    return new Response("no token", { status: 200 });
  }
  const r = await fetch(
    "https://api.github.com/repos/nikhilvidyarthi/pickmyfund-site/actions/workflows/update-data.yml/dispatches",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "pickmyfund-netlify-scheduler",
      },
      body: JSON.stringify({ ref: "main" }),
    }
  );
  console.log("workflow dispatch:", r.status, r.status === 204 ? "started" : await r.text());
  return new Response(String(r.status), { status: 200 });
};

// Cron is in UTC: 03:00–11:30 UTC = 8:30 am–5:00 pm IST, Monday to Friday.
export const config = { schedule: "0,30 3-11 * * 1-5" };
