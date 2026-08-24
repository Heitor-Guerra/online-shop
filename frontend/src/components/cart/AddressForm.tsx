import {
  Button,
  TextField,
} from "@mui/material";
import { useState } from "react";

import type { CreateOrderRequest } from "../../types/order";
import type { Address } from "../../types/address"
import { createOrder } from "../../services/orderService";

interface AddressFormProps {
  disabled: boolean;
  onError: (err: string | null) => void;
  onCreateRequest: (address: Address) => CreateOrderRequest;
  onSuccess: () => void;
}

export default function AddressForm({
  disabled,
  onError,
  onCreateRequest,
  onSuccess,
}: AddressFormProps) {

  const [loading, setLoading] = useState(false);
  const [address, setAddress] = useState<Address>({
    street: "",
    city: "",
    number: "",
    complement: "",
    postal_code: "",
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {

    setAddress((previousAddress: Address) => ({ ...previousAddress, [event.target.name]: event.target.value }));
  };


  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    onError(null);

    try {
      const order: CreateOrderRequest = onCreateRequest(address)

      await createOrder(order);

      onSuccess();
    } catch (err: any) {
      onError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4"
    >
      <TextField
        label="Street"
        name="street"
        value={address.street}
        onChange={handleChange}
        required
        fullWidth
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <TextField
          label="Number"
          name="number"
          value={address.number}
          onChange={handleChange}
          required
          fullWidth
        />

        <TextField
          label="Postal code"
          name="postal_code"
          value={address.postal_code}
          onChange={handleChange}
          required
          fullWidth
        />
      </div>

      <TextField
        label="City"
        name="city"
        value={address.city}
        onChange={handleChange}
        required
        fullWidth
      />

      <TextField
        label="Complement"
        name="complement"
        value={address.complement}
        onChange={handleChange}
        fullWidth
      />

      <Button
        type="submit"
        variant="contained"
        size="large"
        disabled={loading || disabled}
        className="mt-2"
      >
        {loading ? "Placing order..." : "Place order"}
      </Button>
    </form>
  );
}
