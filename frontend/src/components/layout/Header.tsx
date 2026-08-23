import {
  AppBar,
  Box,
  Button,
  IconButton,
  InputAdornment,
  TextField,
  Toolbar,
  Typography,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { Link as RouterLink } from "react-router-dom";
import {logout } from "../../services/authService"
import { useState } from "react";



type HeaderProps = {
  onSearch?: (value: string) => void;
  cartItemCount?: number;
};

function Header({
  onSearch,
  cartItemCount = 0,
}: HeaderProps) {

  const [search, setSearch] = useState("");

  const handleSearchSubmit = ( event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch?.(search);
  }

  const handleLogout = async () => {
    await logout();
  }

  return (
    <AppBar
      position="static"
      className="shadow-md"
    >
      <Toolbar className="mx-auto flex w-full justify-between gap-4 px-4 sm:px-6">
        {/* Logo */}
        <Typography
          component={RouterLink}
          to="/"
          className="whitespace-nowrap font-bold text-white no-underline"
          variant="h6"
        >
          Online Shop
        </Typography>

        {/* Search */}
        <Box
          component="form"
          onSubmit={handleSearchSubmit}
          className="flex-1 max-w-xl"
        >
          <TextField
            fullWidth
            size="small"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search products..."
            className="
              rounded-md bg-white
            "
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      type="submit"
                      className="text-gray-600"
                    >
                      <SearchIcon />
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />
        </Box>

        {/* Desktop navigation */}
        <Box className="hidden items-center gap-1 sm:flex">

          <Button
            component={RouterLink}
            variant="outlined"
            to="/orders"
            color="inherit"
            className="text-white"
          >
            Orders
          </Button>

          <Button
            component={RouterLink}
            variant="outlined"
            onClick={handleLogout}
            to="/login"
            color="inherit"
            className="text-white"
          >
            Logout
          </Button>

          <IconButton
            component={RouterLink}
            to="/cart"
            color="inherit"
            className="text-white"
          >
            <ShoppingCartIcon />

            {cartItemCount > 0 && (
              <span className="
                absolute right-0 top-0 flex h-5 w-5
                items-center justify-center rounded-full
                bg-red-500 text-xs text-white
              ">
                {cartItemCount}
              </span>
            )}
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
