const Cart = ({ cart }) => {
  return (
    <>
      {cart.map((id) => (
        <p key={id}>{id}</p>
      ))}
    </>
  );
};

export default Cart;
