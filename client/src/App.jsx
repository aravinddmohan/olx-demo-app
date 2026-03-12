import Auth from "./components/Auth";
import ItemList from "./components/ItemList";
import Notifications from "./components/Notifications";
import { useState, useEffect } from "react";
import useAuth from "./hooks/useAuth";
import useItems from "./hooks/useItems";
import useNotifications from "./hooks/useNotifications";

import { createItem, sendInterest } from "./services/marketplaceService";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "./firebase";
import {
  requestNotificationPermission,
  listenForMessages,
} from "./services/notificationsService";

function App() {
  const user = useAuth();
  const { items, loadItems } = useItems();
  const [newItem, setNewItem] = useState("");
  const notifications = useNotifications(user?.uid);
  useEffect(() => {
    if (user) {
      requestNotificationPermission();
      listenForMessages();
    }
  }, [user]);

  async function handleCreateItem(title) {
    if (!title.trim()) {
      alert("Enter item name");
      return;
    }

    await createItem(user.uid, title);

    setNewItem("");

    loadItems();
  }

  async function handleInterest(item) {
    try {
      await sendInterest(item, user.uid);
      alert("Interest sent to seller");
    } catch (err) {
      alert(err.message);
    }
  }

  async function markNotificationRead(id) {
    await updateDoc(doc(db, "notifications", id), {
      read: true,
    });
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white flex justify-center">
      <div className="w-full max-w-xl p-6">
        {/* Title */}
        <h1 className="text-3xl font-bold mb-6 text-center">OLX Demo</h1>

        {/* Auth Section */}
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 mb-6">
          <Auth user={user} />
        </div>

        {/* Notifications */}
        <div className="mb-6">
          <Notifications
            notifications={notifications}
            onMarkRead={markNotificationRead}
          />
        </div>

        {/* Marketplace */}
        {user ? (
          <>
            <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 mb-6">
              <h2 className="text-lg font-semibold mb-3">Sell an Item</h2>

              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter item name..."
                  value={newItem}
                  onChange={(e) => setNewItem(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleCreateItem(newItem);
                    }
                  }}
                  className="flex-1 px-3 py-2 bg-gray-900 border border-gray-600 rounded"
                />

                <button
                  onClick={() => {
                    handleCreateItem(newItem);
                  }}
                  className="bg-green-500 hover:bg-green-400 text-black px-4 py-2 rounded font-semibold"
                >
                  Sell
                </button>
              </div>
            </div>

            {/* Items */}
            <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
              <h2 className="text-lg font-semibold mb-4">Available Items</h2>

              <ItemList items={items} onInterest={handleInterest} />
            </div>
          </>
        ) : (
          <div className="text-center text-gray-400 mt-6">
            Please login to view marketplace items.
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
