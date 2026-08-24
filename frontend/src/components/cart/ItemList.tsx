import { Button, List, ListItem, Typography } from "@mui/material";

import type { OrderItem } from "../../types/order";
import ItemDetails from "./ItemDetails";
import { Link as RouterLink } from "react-router-dom";

interface ItemListProps {
  cartItems: OrderItem[];
  increaseQuantity: (item: OrderItem) => void;
  decreaseQuantity: (item: OrderItem) => void;
  removeItem: (item: OrderItem) => void;
}

export default function ItemList({
  cartItems,
  increaseQuantity,
  decreaseQuantity,
  removeItem
}: ItemListProps) {


  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 py-8">
        <Typography color="text.secondary">
          Your cart is empty.
        </Typography>

        <Button variant="outlined" component={RouterLink} to="/">
          Continue shopping
        </Button>
      </div>
    );
  }

  return (
    <List disablePadding>
      {cartItems.map((item) => (
          <ListItem
            disableGutters
            className="flex items-center gap-3 py-4"
          >
            <ItemDetails
              item={item}
              onIncrease={() => increaseQuantity(item)}
              onDecrease={() => decreaseQuantity(item)}
              onRemove={() => removeItem(item)}
            />
          </ListItem>
      ))}
    </List>
  );
}
