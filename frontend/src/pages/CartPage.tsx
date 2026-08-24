import { useOutletContext } from "react-router-dom";

import type { OrderItem } from "../types/order";
import CartBox from "../components/cart/CartBox"


type LayoutContextType = {
  cartItems: OrderItem[];
  increaseQuantity: (item: OrderItem) => void;
  decreaseQuantity: (item: OrderItem) => void;
  removeItem: (item: OrderItem) => void;
  clearCart: () => void;
};

function CartPage() {

  const { cartItems, increaseQuantity, decreaseQuantity, removeItem, clearCart } = useOutletContext<LayoutContextType>();

  return (
    <CartBox cartItems={cartItems} increaseQuantity={increaseQuantity} decreaseQuantity={decreaseQuantity} removeItem={removeItem} clearCart={clearCart} />
  );
}

export default CartPage;
