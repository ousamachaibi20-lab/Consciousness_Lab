const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send(`
    <html>
      <body style="background: #000; color: #0f0; text-align: center; font-family: sans-serif; padding-top: 50px;">
        <h1>🌌 مختبر الوعي: إمبراطورية البراق 🌌</h1>
        <p>مرحباً بك يا مهندس روحي، النظام يعمل بنجاح</p>
        <div style="font-size: 100px; font-weight: bold;">13</div>
        <p style="color: #555;">Sincerity of Direction</p>
      </body>
    </html>
  `);
});

app.listen(PORT, () => console.log("البراق انطلق على المنفذ " + PORT));
