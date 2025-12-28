import Collectible from "./Collectible";

export default function Inventory({ items }) {
  return (
    <div className="inventory">
      <h2>Inventory</h2>
      {items.length === 0 && <p>No collectibles yet.</p>}
      {items.map((item) => (
        <Collectible key={item.id} item={item} />
      ))}
    </div>
  );
}
