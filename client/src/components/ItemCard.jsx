export default function ItemCard({ item, onInterest }) {
  return (
    <div className="bg-gray-900 border border-gray-700 rounded-lg p-4 mb-3 flex justify-between items-center hover:border-gray-500 transition">
      {/* Item info */}
      <div>
        <p className="font-semibold text-white">{item.title}</p>

        <p className="text-xs text-gray-400">
          Seller ID: {item.sellerId?.slice(0, 6)}...
        </p>
      </div>

      {/* Interest button */}
      <button
        onClick={() => onInterest(item)}
        className="bg-blue-500 hover:bg-blue-400 px-3 py-1 rounded text-sm font-medium transition"
      >
        Interested
      </button>
    </div>
  );
}
