import { messaging } from "../firebase";
import { getToken, onMessage } from "firebase/messaging";

export async function requestNotificationPermission() {
  const permission = await Notification.requestPermission();

  if (permission === "granted") {
    const token = await getToken(messaging, {
      vapidKey:
        "BKEFKoyvyfBDoYkcGEQXZ_nl9at0AZYpHTnKtTCwbEtYiSUSO4izfeTWC1CKNCtlwG5YHMkWBz7Y82ODWPdlanA",
    });

    console.log("FCM Token:", token);
  }
}

export function listenForMessages() {
  onMessage(messaging, (payload) => {
    console.log("Message received:", payload);

    alert(payload.notification.title + " - " + payload.notification.body);
  });
}
