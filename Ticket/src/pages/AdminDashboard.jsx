import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setCurrentTicket, closeTicket } from "../store/ticketsSlice";
import {
  Container, Typography, Grid, Card, CardContent,
  Box, Chip, Button, Paper
} from "@mui/material";

const statusColors = {
  open: "warning",
  assigned: "info",
  "in-progress": "secondary",
  resolved: "success",
  closed: "default",
};

const priorityColors = {
  low: "default",
  medium: "info",
  high: "warning",
  critical: "error",
};

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { tickets } = useSelector((s) => s.tickets);

  const stats = ["total", "open", "resolved", "critical"].reduce((acc, key) => {
    acc[key] =
      key === "total"
        ? tickets.length
        : tickets.filter(t =>
            key === "critical"
              ? t.priority === "critical"
              : t.status === key
          ).length;
    return acc;
  }, {});

  return (
    <Container maxWidth="lg" sx={{ mt: 5 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        IT Admin Dashboard
      </Typography>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        {Object.entries(stats).map(([k, v]) => (
          <Grid item xs={12} sm={6} md={3} key={k}>
            <Card elevation={3}>
              <CardContent>
                <Typography color="text.secondary">{k.toUpperCase()}</Typography>
                <Typography variant="h5" fontWeight="bold">{v}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Paper elevation={3}>
        {!tickets.length ? (
          <Box p={4} textAlign="center">
            <Typography color="text.secondary">No tickets found</Typography>
          </Box>
        ) : (
          tickets.map(t => (
            <Box
              key={t.id}
              p={3}
              borderBottom="1px solid #eee"
              display="flex"
              justifyContent="space-between"
            >
              <Box>
                <Typography
                  variant="h6"
                  sx={{ cursor: "pointer" }}
                  onClick={() => {
                    dispatch(setCurrentTicket(t));
                    navigate(`/ticket/${t.id}`);
                  }}
                >
                  {t.title}
                </Typography>

                <Box mt={1} display="flex" gap={1}>
                  <Chip label={t.status} color={statusColors[t.status]} size="small" />
                  <Chip label={t.priority} color={priorityColors[t.priority]} size="small" />
                </Box>

                <Typography variant="body2" mt={1} color="text.secondary">
                  {t.description}
                </Typography>
              </Box>

              <Button
                variant="contained"
                color="error"
                size="small"
                onClick={() => dispatch(closeTicket(t.id))}
              >
                Close
              </Button>
            </Box>
          ))
        )}
      </Paper>
    </Container>
  );
};

export default AdminDashboard;