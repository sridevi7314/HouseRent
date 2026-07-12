import { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { Box, Button, Card, CardContent, Stack, TextField, Typography, Alert, Snackbar } from '@mui/material';
import { EventAvailable } from '@mui/icons-material';
import api from '../services/api';
import PageShell from '../components/PageShell';

const BookPropertyPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ startDate: '', endDate: '' });
  const [error, setError] = useState('');
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await api.post('/bookings', { propertyId: id, ...form });
      setSnackbarOpen(true);
      setTimeout(() => navigate('/bookings'), 500);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create booking');
    }
  };

  return (
    <PageShell title="Book Property" subtitle="Reserve your stay with a polished flow">
      <Card sx={{ maxWidth: 560, mx: 'auto', borderRadius: 3 }}>
        <CardContent>
          <Stack direction="row" spacing={1} alignItems="center" mb={2}>
            <EventAvailable color="primary" />
            <Typography variant="h6" fontWeight={700}>Choose your dates</Typography>
          </Stack>
          {error ? <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert> : null}
          <Box component="form" onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <TextField label="Start Date" name="startDate" type="date" InputLabelProps={{ shrink: true }} required value={form.startDate} onChange={handleChange} />
              <TextField label="End Date" name="endDate" type="date" InputLabelProps={{ shrink: true }} required value={form.endDate} onChange={handleChange} />
              <Stack direction="row" spacing={2}>
                <Button type="submit" variant="contained">Book Now</Button>
                <Button component={Link} to="/properties" variant="outlined">Cancel</Button>
              </Stack>
            </Stack>
          </Box>
        </CardContent>
      </Card>

      <Snackbar open={snackbarOpen} autoHideDuration={3000} onClose={() => setSnackbarOpen(false)}>
        <Alert severity="success" onClose={() => setSnackbarOpen(false)}>Booking created successfully</Alert>
      </Snackbar>
    </PageShell>
  );
};

export default BookPropertyPage;
