// Netlify scheduled function: starts the "Update market data" GitHub Action twice a day on
// weekdays, at 12:30 pm and 7:30 pm IST. The evening run is after NSE publishes its daily index
// file, so every index has its closing value. GitHub's own schedule often runs hours late, so
// this is the only timer.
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

// Cron is in UTC: 07:00 and 14:00 UTC = 12:30 pm and 7:30 pm IST, Monday to Friday.
export const config = { schedule: "0 7,14 * * 1-5" };
