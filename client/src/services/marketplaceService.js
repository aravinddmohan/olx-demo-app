import { db } from "../firebase";
import { collection, addDoc, doc, getDoc } from "firebase/firestore";

export async function createItem(uid, title) {
  if (!uid) {
    throw new Error("User not authenticated");
  }

  if (!title) {
    throw new Error("Item title required");
  }

  await addDoc(collection(db, "items"), {
    title: title,
    sellerId: uid,
    createdAt: Date.now(),
  });
}

export async function sendInterest(item, buyerId) {
  if (item.sellerId === buyerId) {
    throw new Error("You cannot show interest in your own item");
  }

  await addDoc(collection(db, "interests"), {
    itemId: item.id,
    sellerId: item.sellerId,
    buyerId,
    createdAt: Date.now(),
  });

  await addDoc(collection(db, "notifications"), {
    userId: item.sellerId,
    message: `Buyer ${buyerId} interested in your item`,
    read: false,
    createdAt: Date.now(),
  });

  const userRef = doc(db, "users", item.sellerId);
  const userSnap = await getDoc(userRef);

  if (!userSnap.exists()) {
    console.log("Seller document not found");
    return;
  }

  const sellerToken = userSnap.data().fcmToken;

  console.log("Seller token:", sellerToken);

  await fetch("http://localhost:5000/send-notification", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      token: sellerToken,
      title: "New Interest 👀",
      body: `Buyer ${buyerId} interested in your item`,
    }),
  });
}
