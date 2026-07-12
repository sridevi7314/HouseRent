import { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Stack,
  Typography,
} from '@mui/material';
import api from '../services/api';

const BookingsPage = () => {
  const [bookings, setBookings] = useState([]);
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const fetchBookings = async () => {
    const response = await api.get('/bookings');
    setBookings(response.data);
  };

  useEffect(() => {
    let active = true;

    const loadBookings = async () => {
      try {
        const response = await api.get('/bookings');
        if (active) {
          setBookings(response.data);
        }
      } catch {
        if (active) {
          setBookings([]);
        }
      }
    };

    void loadBookings();

    return () => {
      active = false;
    };
  }, []);

  const updateStatus = async (id, status) => {
    await api.put(`/bookings/${id}`, { status });
    await fetchBookings();
  };

  return (
    <Box sx={{ p: 4, bgcolor: '#f5f7fb', minHeight: '100vh' }}>
      <Typography variant="h4" fontWeight={700} mb={3}>Bookings</Typography>
      <Stack spacing={2}>
        {bookings.map((booking) => (
          <Card key={booking._id}>
            <CardContent>
              <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" spacing={2}>
                <Box>
                  <Typography variant="h6" fontWeight={700}>{booking.property?.title}</Typography>
                  <Typography color="text.secondary">{booking.property?.location}</Typography>
                  <Typography variant="body2" mt={1}>Tenant: {booking.tenant?.name}</Typography>
                  <Typography variant="body2">Owner: {booking.owner?.name}</Typography>
                  <Typography variant="body2">Dates: {new Date(booking.startDate).toLocaleDateString()} - {new Date(booking.endDate).toLocaleDateString()}</Typography>
                </Box>
                <Box>
                  <Chip label={booking.status} color={booking.status === 'Approved' ? 'success' : booking.status === 'Rejected' ? 'error' : 'default'} sx={{ mb: 2 }} />
                  {user?.role === 'owner' && booking.status === 'Pending' ? (
                    <Stack direction="row" spacing={1}>
                      <Button variant="contained" color="success" onClick={() => updateStatus(booking._id, 'Approved')}>Approve</Button>
                      <Button variant="contained" color="error" onClick={() => updateStatus(booking._id, 'Rejected')}>Reject</Button>
                    </Stack>
                  ) : null}
                </Box>
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Box>
  );
};

export default BookingsPage;
