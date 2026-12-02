export default function Cart({ cart, onRemove }) {
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <div className="card p-3">
      <h5>Your Cart</h5>
      {cart.length === 0 && <p className="text-muted">Cart is empty</p>}
      {cart.map((i) => (
        <div key={i.id} className="d-flex justify-content-between mb-2">
          <span>{i.name} × {i.qty}</span>
          <span>
            ₹{i.price * i.qty}{' '}
            <button className="btn btn-sm btn-outline-danger" onClick={() => onRemove(i.id)}>x</button>
          </span>
        </div>
      ))}
      <hr />
      <h6>Total: ₹{total}</h6>
    </div>
  );
}
