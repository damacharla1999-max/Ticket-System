import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { createTicket } from "../store/ticketsSlice";
import {
  Container, TextField, Button, Typography,
  MenuItem, Box, Paper
} from "@mui/material";

const categories = [
  "Access Issue","Network Issue","Hardware Problem",
  "Software Issue","Account Issue","Other"
];

const CreateTicket = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentUser } = useSelector(s => s.user);

  const [form, setForm] = useState({
    title: "", description: "", category: "",
    priority: "medium", attachments: []
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.title.trim() || form.title.length < 3)
      e.title = "Min 3 characters required";
    if (!form.description.trim() || form.description.length < 10)
      e.description = "Min 10 characters required";
    if (!form.category) e.category = "Category required";
    setErrors(e);
    return !Object.keys(e).length;
  };

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleFile = e =>
    setForm({ ...form, attachments: [...e.target.files] });

  const handleSubmit = e => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    dispatch(createTicket({
      ...form,
      createdBy: currentUser.id,
      employeeName: currentUser.name,
      employeeEmail: currentUser.email,
      attachments: form.attachments.map(f => ({
        name: f.name, size: f.size, type: f.type
      }))
    }));
    setLoading(false);
    navigate("/employee/dashboard");
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 6 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h5" fontWeight="bold" mb={3}>
          Create New Ticket
        </Typography>

        <Box component="form" onSubmit={handleSubmit} display="flex" flexDirection="column" gap={2}>
          <TextField
            label="Title *"
            name="title"
            value={form.title}
            onChange={handleChange}
            error={!!errors.title}
            helperText={errors.title}
            fullWidth
          />

          <TextField
            select
            label="Category *"
            name="category"
            value={form.category}
            onChange={handleChange}
            error={!!errors.category}
            helperText={errors.category}
            fullWidth
          >
            {categories.map(c => (
              <MenuItem key={c} value={c}>{c}</MenuItem>
            ))}
          </TextField>

          <TextField
            select
            label="Priority"
            name="priority"
            value={form.priority}
            onChange={handleChange}
            fullWidth
          >
            {["low","medium","high","critical"].map(p => (
              <MenuItem key={p} value={p}>{p}</MenuItem>
            ))}
          </TextField>

          <TextField
            label="Description *"
            name="description"
            value={form.description}
            onChange={handleChange}
            error={!!errors.description}
            helperText={errors.description}
            multiline rows={4}
            fullWidth
          />

          <Button variant="outlined" component="label">
            Upload Attachments
            <input hidden multiple type="file" onChange={handleFile} />
          </Button>

          {form.attachments.length > 0 && (
            <Typography variant="body2" color="text.secondary">
              {form.attachments.length} file(s) selected
            </Typography>
          )}

          <Box display="flex" justifyContent="flex-end" gap={2} mt={2}>
            <Button variant="outlined" onClick={() => navigate("/employee/dashboard")}>
              Cancel
            </Button>
            <Button variant="contained" type="submit" disabled={loading}>
              {loading ? "Creating..." : "Create Ticket"}
            </Button>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
};

export default CreateTicket;