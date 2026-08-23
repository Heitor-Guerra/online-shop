import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Tab,
  Tabs,
  Alert,
  CircularProgress
} from "@mui/material";

import { login, register } from "../services/authService"

function AuthPage() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    username: "",
    full_name: "",
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isLogin) {
        await login(formData)
      } else {
        await register(formData)
      }
      navigate("/");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      className="min-h-screen flex items-center justify-center bg-gray-100 p-4"
    >
      <Paper elevation={3} className="w-full max-w-md p-4 rounded-xl">
        <Box className="text-center mb-6">
          <Typography variant="h4" className="font-bold">
            {isLogin ? "Welcome Back" : "Create Account"}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {isLogin ? "Please enter your details to sign in" : "Join our community today"}
          </Typography>
        </Box>

        <Tabs
          value={isLogin ? 0 : 1}
          onChange={(_, newValue) => setIsLogin(newValue === 0)}
          centered
          className="mb-6"
        >
          <Tab label="Login" />
          <Tab label="Register" />
        </Tabs>

        {error && (
          <Alert severity="error" className="mb-4">
            {error}
          </Alert>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {!isLogin && (
            <>
              <TextField
                label="Full Name"
                name="full_name"
                value={formData.full_name}
                onChange={handleChange}
                required
                fullWidth
              />
              <TextField
                label="Username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
                fullWidth
              />
            </>
          )}

          <TextField
            label="Email Address"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
            fullWidth
          />

          <TextField
            label="Password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            required
            fullWidth
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            disabled={loading}
            className="py-3 mt-2"
            endIcon={loading && <CircularProgress size={20} color="inherit" />}
          >
            {loading ? "Processing..." : isLogin ? "Log In" : "Sign Up"}
          </Button>
        </form>
      </Paper>
    </Box>
  );
}

export default AuthPage;
