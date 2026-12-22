import { useState } from "react";

function Product(props) {
  const [quantity, setQuantity] = useState(1);

  const increase = () => {
    setQuantity(quantity + 1);
  };

  const decrease = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const totalPrice = props.price * quantity;

  return (
    <div>
      <h2>{props.name}</h2>
      <p>상품 가격: {props.price.toLocaleString()}원</p>
      <button onClick={decrease}>-</button>
      <span> {quantity}개 </span>
      <button onClick={increase}>+</button>
      <h3>
        총 가격: {totalPrice.toLocaleString()}원
      </h3>
      <hr></hr>
    </div>
  );
}
function App(){
    return <>
        <h2>상품 주문</h2>
        <Product name="무선 키보드" price={30000}></Product>
        <Product name="리액트 책" price={50000}></Product>
    </>
}

export default App;