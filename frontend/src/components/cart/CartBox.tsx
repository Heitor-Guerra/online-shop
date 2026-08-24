import { useState } from "react";

import {
  Alert,
  Box,
  Card,
  CardContent,
  Typography,
} from "@mui/material";

import type { Address } from "../../types/address";
import type { OrderItem } from "../../types/order"
import AddressForm from "./AddressForm"
import ItemList from "./ItemList";

type CartBoxProps = {
  cartItems: OrderItem[];
  increaseQuantity: (item: OrderItem) => void;
  decreaseQuantity: (item: OrderItem) => void;
  removeItem: (item: OrderItem) => void;
  clearCart: () => void;
}

function CartBox({
  cartItems,
  increaseQuantity,
  decreaseQuantity,
  removeItem,
  clearCart }: CartBoxProps) {

  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleCreateRequest = (address: Address) => {
    return {
      ...address,
      items: cartItems,
    };
  }

  const handleSuccess = () => {
    clearCart()
    setSuccess(true);
  }

  if (success) {
    return (
        <Alert severity="success" className="mx-auto flex max-w-2xl flex-col items-center gap-5 px-4 py-10 text-center">
          Your order was created successfully.
        </Alert>
    );
  }

  return (
    <>
      <Typography
        variant="h4"
        component="h1"
        className="mb-6 font-bold"
      >
        Your cart
      </Typography>

      {error && (
        <Alert severity="error" className="mb-6">
          {error}
        </Alert>
      )}

      <Box component="section" className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardContent>
            <Typography
              variant="h6"
              component="h2"
              className="mb-4"
            >
              Items
            </Typography>

            <ItemList
              cartItems={cartItems}
              increaseQuantity={increaseQuantity}
              decreaseQuantity={decreaseQuantity}
              removeItem={removeItem}
            />
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Typography
              variant="h6"
              component="h2"
              className="mb-4"
            >
              Delivery address
            </Typography>

            <AddressForm
              disabled={cartItems.length === 0}
              onError={(err: string | null) => setError(err)}
              onCreateRequest={handleCreateRequest}
              onSuccess={handleSuccess}
            />
          </CardContent>
        </Card>
      </Box>
    </>
  );
}

export default CartBox;
