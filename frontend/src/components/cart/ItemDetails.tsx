import {
  IconButton,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import RemoveIcon from "@mui/icons-material/Remove";

import type { OrderItem } from "../../types/order";

interface ItemDetailsProps {
  item: OrderItem;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
}

export default function ItemDetails({
  item,
  onIncrease,
  onDecrease,
  onRemove,
}: ItemDetailsProps) {
  return (
    <div className="flex items-center justify-between gap-3 py-4">
      <div>
        <Typography variant="subtitle1">
          Item #{item.item}
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Quantity: {item.quantity}
        </Typography>
      </div>

      <div className="flex items-center">
        <IconButton
          size="small"
          onClick={onDecrease}
          aria-label="Decrease quantity"
        >
          <RemoveIcon />
        </IconButton>

        <Typography className="mx-2 min-w-5 text-center">
          {item.quantity}
        </Typography>

        <IconButton
          size="small"
          onClick={onIncrease}
          aria-label="Increase quantity"
        >
          <AddIcon />
        </IconButton>

        <IconButton
          color="error"
          onClick={onRemove}
          aria-label="Remove item"
        >
          <DeleteIcon />
        </IconButton>
      </div>
    </div>
  );
}
