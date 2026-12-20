const deepLink = `hevycsvwidget://oauth/callback?access_token=${encodeURIComponent(accessToken)}`;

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
