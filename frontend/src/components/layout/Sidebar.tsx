import { useCategories } from "../../hooks/useCategories"
import { Alert, CircularProgress } from "@mui/material";
import CategoryList from "./CategoryList";


type SidebarProps = {
  selectedCategoryId: number | null;
  onSelectCategory: (categoryId: number | null) => void;
};

function Sidebar({
  selectedCategoryId,
  onSelectCategory,
}: SidebarProps) {
  const { categories, loading, error } = useCategories();

  if (loading) {
    return <CircularProgress size={24} />;
  }

  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  return (
    <CategoryList
      categories={categories}
      selectedCategoryId={selectedCategoryId}
      onSelectCategory={onSelectCategory}
    />
  );
}

export default Sidebar
