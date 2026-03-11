import { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

export default function useItems() {
  const [items, setItems] = useState([]);

  async function loadItems() {
    const snapshot = await getDocs(collection(db, "items"));

    const list = [];

    snapshot.forEach((doc) => {
      list.push({
        id: doc.id,
        ...doc.data(),
      });
    });

    setItems(list);
  }

  useEffect(() => {
    loadItems();
  }, []);

  return { items, loadItems };
}
