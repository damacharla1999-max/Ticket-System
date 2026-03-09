import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { login } from "../store/userSlice";
import {
  Container, Paper, Typography, TextField,
  Button, MenuItem, Box
} from "@mui/material";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "employee",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};

    if (!form.email) e.email = "Email is required";
    else if (
      form.role === "admin" && form.email !== "admin@123"
    ) e.email = "Invalid admin credentials";
    else if (
      form.role === "employee" &&
      !/\S+@\S+\.\S+/.test(form.email)
    ) e.email = "Invalid email";

    if (!form.password) e.password = "Password required";
    else if (form.password.length < 6)
      e.password = "Min 6 characters required";

    setErrors(e);
    return !Object.keys(e).length;
  };

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    if (!validate()) return;

    const userData = {
      id: form.role === "admin" ? "admin1" : "emp1",
      name: form.role === "admin" ? "Admin User" : "Employee User",
      email: form.email,
    };

    dispatch(login({ user: userData, role: form.role }));
    navigate(`/${form.role}/dashboard`);
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 10 }}>
      <Paper elevation={4} sx={{ p: 4 }}>
        <Typography variant="h5" align="center" fontWeight="bold" mb={3}>
          Sign in to Ticket System
        </Typography>

        <Box component="form" onSubmit={handleSubmit} display="flex" flexDirection="column" gap={2}>
          <TextField
            label={form.role === "admin" ? "admin@123" : "Email"}
            name="email"
            value={form.email}
            onChange={handleChange}
            error={!!errors.email}
            helperText={errors.email}
            fullWidth
          />

          <TextField
            label="Password"
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            error={!!errors.password}
            helperText={errors.password}
            fullWidth
          />

          <TextField
            select
            label="Role"
            name="role"
            value={form.role}
            onChange={handleChange}
            fullWidth
          >
            <MenuItem value="employee">Employee</MenuItem>
            <MenuItem value="admin">IT Admin</MenuItem>
          </TextField>

          <Button type="submit" variant="contained" size="large">
            Sign In
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default Login;