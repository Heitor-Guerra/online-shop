import { useState } from 'react'
import { Outlet } from "react-router-dom";
import Header from "./Header"
import Sidebar from "./Sidebar"
import { Box, Typography } from '@mui/material';

function AppLayout() {
  const [cartItems, setCartItems] = useState<number[]>();
  const [search, setSearch] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);


  const selectCategory = (categoryId: number | null) => {
    setSelectedCategoryId(categoryId)
    setSearch("")
  }

  const addToCart = (itemId: number) => {
    setCartItems((prevItems) => {
      const currentItems = prevItems || [];
      return [...currentItems, itemId];
    });
  };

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
        <Outlet context={{ search, selectedCategoryId, addToCart }} />
      </Box>

    </>
      )
  }
export default AppLayout
