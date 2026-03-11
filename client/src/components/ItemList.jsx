import ItemCard from "./ItemCard";

export default function ItemList({ items, onInterest }) {
  return (
    <>
      <h2>Available Items</h2>

      {items.map((item) => (
        <ItemCard key={item.id} item={item} onInterest={onInterest} />
      ))}
    </>
  );
}
