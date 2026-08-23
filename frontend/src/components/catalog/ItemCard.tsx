import {
  Card,
  CardHeader,
  CardContent,
  CardActions,
  Typography,
  Button,
  Box,
  Chip,
  IconButton
} from "@mui/material";
import { useState } from "react";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";

import type { Item } from "../../types/item"
import type { OrderItem } from "../../types/order";

type ItemCardProps = {
  item: Item;
  onAddToCart: (item: OrderItem) => void;
};

function ItemCard({ item, onAddToCart }: ItemCardProps) {

  const [qty, setQty] = useState(1);

  const handleIncrement = () => {
    if (qty < item.stock) setQty((prev: number) => prev + 1);
  };

  const handleDecrement = () => {
    if (qty > 1) setQty((prev: number) => prev - 1);
  };

  const handleAdd = () => {
    onAddToCart({itemId: item.id, quantity: qty})
  };

  return (
    <Card
      className="h-full flex flex-col transition-shadow duration-300 hover:shadow-lg"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        borderRadius: 2
      }}
    >
      <Box
        className="relative aspect-square overflow-hidden bg-gray-100"
      >
        <img
          src={item.image_url}
          alt={item.name}
          className="w-full h-full object-contain p-4 transition-transform duration-300 hover:scale-105"
        />

        <Chip
          label={`${item.stock} in stock`}
          size="small"
          className="absolute top-2 right-2"
          color={item.stock < 10 ? "error" : "default"}
          variant="filled"
        />
      </Box>

      <CardHeader
        title={
          <Typography variant="subtitle1" className="font-bold line-clamp-1">
            {item.name}
          </Typography>
        }
        subheader={
          <Typography variant="body2" color="text.secondary">
            {item.brand}
          </Typography>
        }
      />

      <CardContent className="grow">
        <Box className="flex justify-between items-center mb-3">
          <Typography variant="h6" className="font-bold text-primary">
            ${item.price.toFixed(2)}
          </Typography>
          <Box className="flex items-center text-gray-500" sx={{ fontSize: '0.75rem' }}>
            <Typography variant="caption">{item.selled} sold</Typography>
          </Box>
        </Box>

        <Box className="flex flex-wrap gap-1">
          {item.categories.slice(0, 2).map(cat => (
            <Chip
              key={cat.id}
              label={cat.name}
              size="small"
              variant="outlined"
              className="text-[10px] h-5"
            />
          ))}
        </Box>
      </CardContent>

      <CardActions className="p-4 pt-0">
        <Box className="flex items-center justify-center gap-4 p-2 bg-gray-50 rounded-lg border">
          <IconButton size="small" onClick={handleDecrement} disabled={qty <= 1}>
            <RemoveIcon fontSize="small" />
          </IconButton>

          <Typography className="font-bold w-8 text-center">
            {qty}
          </Typography>

          <IconButton size="small" onClick={handleIncrement} disabled={qty >= item.stock}>
            <AddIcon fontSize="small" />
          </IconButton>
        </Box>

        <Button
          fullWidth
          variant="contained"
          startIcon={<ShoppingCartIcon />}
          onClick={handleAdd}
          disabled={item.stock === 0}
          className="py-2"
        >
          {item.stock === 0 ? "Out of Stock" : "Add to Cart"}
        </Button>
      </CardActions>
    </Card>
  );
}

export default ItemCard;
