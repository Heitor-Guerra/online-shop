import { List, ListItemButton, ListItemText } from "@mui/material";
import type { Category } from "../../types/category"

type CategoryListProps = {
  categories: Category[];
  selectedCategoryId: number | null;
  onSelectCategory: (categoryId: number | null) => void;
};

function CategoryList({
  categories,
  selectedCategoryId,
  onSelectCategory }: CategoryListProps) {
  return (
    <List>
      <ListItemButton
        selected={selectedCategoryId === null}
        onClick={() => onSelectCategory(null)}
        sx={{
          color: "inherit", // Keeps it white/contrast text by default
          "&:hover": {
            bgcolor: "rgba(255, 255, 255, 0.1)",
          },
          "&.Mui-selected": {
            bgcolor: "background.paper", // White/Light bg
            color: "primary.main",       // Primary text color
            fontWeight: "bold",
            "&:hover": {
              bgcolor: "background.paper",
            },
          },
        }}>
        <ListItemText primary="All categories" />
      </ListItemButton>

      {categories.map((category) => (
        <ListItemButton
          key={category.id}
          selected={selectedCategoryId === category.id}
          onClick={() => onSelectCategory(category.id)}
          sx={{
            color: "inherit",
            "&:hover": {
              bgcolor: "rgba(255, 255, 255, 0.1)",
            },
            "&.Mui-selected": {
              bgcolor: "background.paper",
              color: "primary.main",
              fontWeight: "bold",
              "&:hover": {
                bgcolor: "background.paper",
              },
            },
          }}>
          <ListItemText primary={category.name} />
        </ListItemButton>
      ))}
    </List>
  );
}

export default CategoryList
