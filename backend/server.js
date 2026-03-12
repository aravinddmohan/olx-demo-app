const express = require("express");
const cors = require("cors");
const admin = require("firebase-admin");

const serviceAccount = require("./serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const app = express();
app.use(cors());
app.use(express.json());

app.post("/send-notification", async (req, res) => {
  console.log("Incoming request:", req.body);
  const { token, title, body } = req.body;

  try {
    await admin.messaging().send({
      token: token,
      data: {
        title: title,
        body: body,
      },
    });
    console.log("Push notification sent successfully");
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json(err);
  }
});
app.listen(5000, () => {
  console.log("Notification server running on port 5000");
});
