import { messaging, db, auth } from "../firebase";
import { getToken, onMessage } from "firebase/messaging";
import { doc, setDoc } from "firebase/firestore";

export async function requestNotificationPermission() {
  const permission = await Notification.requestPermission();
  
  if (permission === "granted") {
    const token = await getToken(messaging, {
      vapidKey:
        "BKEFKoyvyfBDoYkcGEQXZ_nl9at0AZYpHTnKtTCwbEtYiSUSO4izfeTWC1CKNCtlwG5YHMkWBz7Y82ODWPdlanA",
    });

    const user = auth.currentUser;

    if (user && token) {
      await setDoc(
        doc(db, "users", user.uid),
        { fcmToken: token },
        { merge: true },
      );
    }

    console.log("FCM Token stored:", token);
  }
}

export function listenForMessages() {
  onMessage(messaging, (payload) => {
    console.log("Message received:", payload);

    alert(payload.notification.title + " - " + payload.notification.body);
  });
}
