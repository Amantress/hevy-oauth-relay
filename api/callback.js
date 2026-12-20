export default async function handler(req, res) {
  const { code, error } = req.query;

  if (error || !code) {
    return res.status(400).send(`OAuth error: ${error || "missing code"}`);
  }

  try {
    const tokenRes = await fetch("https://hevy.com/api/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code: String(code),
        client_id: process.env.HEVY_CLIENT_ID,
        client_secret: process.env.HEVY_CLIENT_SECRET,
        redirect_uri: process.env.HEVY_REDIRECT_URI,
      }),
    });

    const data = await tokenRes.json();

    if (!tokenRes.ok || !data.access_token) {
      return res.status(502).json({ error: "Token exchange failed", details: data });
    }

    const deepLink = `hevycsvwidget://oauth/callback?access_token=${encodeURIComponent(data.access_token)}`;

    res.setHeader("Content-Type", "text/html; charset=utf-8");
    return res.status(200).send(`<!doctype html>
<html>
  <head>
    <meta http-equiv="refresh" content="0;url=${deepLink}" />
    <script>window.location.replace(${JSON.stringify(deepLink)});</script>
    <title>Returning to HevyCsvWidget</title>
  </head>
  <body>
    <p>Returning to HevyCsvWidget...</p>
    <p><a href="${deepLink}">Open HevyCsvWidget</a></p>
  </body>
</html>`);
  } catch (err) {
    return res.status(500).send(`Server error: ${err.message}`);
  }
}
