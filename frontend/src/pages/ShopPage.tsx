import ItemGrid from "../components/catalog/ItemGrid"
import { useOutletContext } from "react-router-dom";
import type { OrderItem } from "../types/order";

type LayoutContextType = {
  search: string;
  selectedCategoryId: number | null;
  addToCart: (item: OrderItem) => void;
};


function ShopPage() {
  const { search, selectedCategoryId, addToCart } = useOutletContext<LayoutContextType>();

  return (
    <ItemGrid search={search} selectedCategoryId={selectedCategoryId} onAddToCart={addToCart}/>
  );
}

export default ShopPage
