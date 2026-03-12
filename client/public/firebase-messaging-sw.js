importScripts(
  "https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js",
);
importScripts(
  "https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js",
);

firebase.initializeApp({
  apiKey: "AIzaSyDBYTsab39ba61IeecwjgymfeT0X5cumXA",
  authDomain: "olx-notify-demo.firebaseapp.com",
  projectId: "olx-notify-demo",
  messagingSenderId: "56756238625",
  appId: "1:56756238625:web:8ca2a215b271f2b945a660",
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(function (payload) {
  console.log("FCM Background message:", payload);

  const { title, body } = payload.data;

  self.registration.showNotification(title, {
    body: body,
  });
});
