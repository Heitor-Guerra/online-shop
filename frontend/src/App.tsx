import { BrowserRouter, Route, Routes } from "react-router-dom";
import AppLayout from "./components/layout/AppLayout";
import ProtectedRoute from "./pages/ProtectedRoute"
import AuthPage from "./pages/AuthPage"
import CartPage from "./pages/CartPage"
import ShopPage from "./pages/ShopPage"
import OrdersPage from "./pages/OrdersPage"


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<AuthPage />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route path="/" element={<ShopPage />} />
            <Route path="/orders" element={<OrdersPage />} />
            <Route path="/cart" element={<CartPage />} />
          </Route>
        </Route>

      </Routes>
    </BrowserRouter>
  );
}
