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

    // For quick testing: show the token so you can copy it into the app,
    // or redirect straight to your Android deep link:
    // res.redirect(`hevycsvwidget://oauth?token=${encodeURIComponent(data.access_token)}`);
    res.setHeader("Content-Type", "text/html");
    return res.status(200).send(`
      <h2>Hevy Connected!</h2>
      <p>Copy this access token into Hevy PR Widget:</p>
      <textarea rows="5" cols="60" readonly>${data.access_token}</textarea>
    `);
  } catch (err) {
    return res.status(500).send(`Server error: ${err.message}`);
  }
}
