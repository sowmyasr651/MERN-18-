export default function FoodCard({ item, onAdd }) {
  return (
    <div className="card h-100 shadow-sm">
      <div className="card-body">
        <h5>{item.name}</h5>
        <p className="text-muted">{item.category}</p>
        <p className="fw-bold">₹{item.price}</p>
        <button className="btn btn-primary" onClick={() => onAdd(item)}>Add to cart</button>
      </div>
    </div>
  );
}
