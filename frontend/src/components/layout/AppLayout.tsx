import { useState } from 'react'
import Header from "./Header"
import Sidebar from "./Sidebar"
import { Box, Typography } from '@mui/material';
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useLoggedUser } from "../../hooks/useLoggedUser";
import type { OrderItem } from '../../types/order';


type LayoutContextType = {
  search: string;
  selectedCategoryId: number | null;
  addToCart: (item: OrderItem) => void;
  cartItems: OrderItem[];
  increaseQuantity: (item: OrderItem) => void;
  decreaseQuantity: (item: OrderItem) => void;
  removeItem: (item: OrderItem) => void;
  clearCart: () => void;
};

function AppLayout() {
  const [cartItems, setCartItems] = useState<OrderItem[]>([]);
  const [search, setSearch] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);
  const { loading, error } = useLoggedUser()

  {/* Auth redirecting */ }

  const location = useLocation()
  if (loading) {
    return <div>Loading...</div>;
  }
  if (error) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  const selectCategory = (categoryId: number | null) => {
    setSelectedCategoryId(categoryId)
    setSearch("")
  }

  const addToCart = (item: OrderItem) => {
    setCartItems((prevItems) => {
      const currentItems = prevItems || [];
      return [...currentItems, item];
    });
  };

  const increaseQuantity = (itemToBeIncreased: OrderItem) => {
    setCartItems((items) =>
      items.map((item) =>
        item === itemToBeIncreased
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (itemToBeDecreased: OrderItem) => {
    setCartItems((items) =>
      items
        .map((item) =>
          item === itemToBeDecreased
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (itemRemoved: OrderItem) => {
    setCartItems((items) =>
      items.filter((item) => item !== itemRemoved)
    );
  };

  const clearCart = () => {
    setCartItems([])
  }


  const context: LayoutContextType = {
    search,
    selectedCategoryId,
    addToCart,
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    clearCart
  }

  return (
    <>
      <Box component="header" className="fixed left-0 right-0 top-0 z-40 h-16">
        <Header
          onSearch={setSearch}
          cartItemCount={cartItems?.length}
        />
      </Box>

      <Box
        component="aside"
        className="fixed bottom-0 left-0 top-16 w-72 overflow-y-auto p-4 z-50"
        sx={{
          bgcolor: "primary.main",
          color: "primary.contrastText",
        }}
      >
        <Typography variant="h5" component="h2" className="mb-4">
          Categories
        </Typography>

        <Sidebar
          selectedCategoryId={selectedCategoryId}
          onSelectCategory={selectCategory}
        />
      </Box>

      {/* Since It uses outlet, It's necessary to pass context to the pages */}
      <Box component="main" className="ml-72 min-h-screen p-4 pt-20">
        <Outlet context={context} />
      </Box>

    </>
      )
  }
export default AppLayout
