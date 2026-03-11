export default function Notifications({ notifications, onMarkRead }) {
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <div>
      <h2 className="text-lg font-semibold mb-3">
        Notifications
        <span className="ml-2 text-yellow-400">({unread})</span>
      </h2>

      {notifications.length === 0 && (
        <p className="text-gray-400 text-sm">No notifications yet</p>
      )}

      {notifications.map((n) => (
        <div
          key={n.id}
          className={`border rounded-lg p-3 mb-2 flex justify-between items-center
          ${
            n.read
              ? "bg-gray-800 border-gray-700"
              : "bg-yellow-900 border-yellow-500"
          }`}
        >
          <p className="text-sm">{n.message}</p>

          {!n.read && (
            <button
              onClick={() => onMarkRead(n.id)}
              className="bg-yellow-500 hover:bg-yellow-400 text-black text-xs px-2 py-1 rounded"
            >
              Mark as read
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
