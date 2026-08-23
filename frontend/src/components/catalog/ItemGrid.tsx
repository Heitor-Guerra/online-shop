import { Alert, CircularProgress, Grid, Box, Typography } from "@mui/material";
import { useItems } from "../../hooks/useItems"
import ItemCard from "./ItemCard"
import type { OrderItem } from "../../types/order";

type ItemGridProps = {
  search: string;
  selectedCategoryId: number | null;
  onAddToCart: (item: OrderItem) => void;
};

function ItemGrid({ search, selectedCategoryId, onAddToCart }: ItemGridProps) {
  const {items, loading, error} = useItems(search, selectedCategoryId)


  if (loading) {
    return (
      <Box component="div" className="flex justify-center align-middle min-h-1/3">
        <CircularProgress/>
      </Box>
    );  }

  if (error) {
    return (
      <Box component="div" className="flex justify-center align-middle">
        <Alert severity="error" variant="filled" sx={{ width: "100%", maxWidth: 600 }}>
          {error}
        </Alert>
      </Box>
    );
  }

  if (items.length === 0) {
     return (
       <Box component="div" className="flex justify-center align-middle" color="text.secondary">
         <Typography variant="h4">No items found matching your criteria.</Typography>
       </Box>
     );
   }


  return (
    <Grid container spacing={3}>
      {items.map((item) => (
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={item.id}>
          <ItemCard item={item} onAddToCart={onAddToCart} />
        </Grid>
      ))}
    </Grid>
  )
}

export default ItemGrid;
