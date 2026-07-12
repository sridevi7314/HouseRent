import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Grid,
  Card,
  CardContent,
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Chip,
  Stack,
  Alert,
} from '@mui/material';
import api from '../services/api';

const drawerWidth = 240;

const OwnerDashboardPage = () => {
  const navigate = useNavigate();
  const [view, setView] = useState('overview');
  const [overview, setOverview] = useState(null);
  const [properties, setProperties] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState('');
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  useEffect(() => {
    if (!user || user.role !== 'owner') {
      navigate('/login');
      return;
    }

    const loadData = async () => {
      const [overviewRes, propertiesRes, bookingsRes] = await Promise.all([
        api.get('/owner/overview'),
        api.get('/owner/properties'),
        api.get('/owner/bookings'),
      ]);

      setOverview(overviewRes.data);
      setProperties(propertiesRes.data);
      setBookings(bookingsRes.data);
    };

    loadData();
  }, [navigate, user]);

  const removeProperty = async (id) => {
    await api.delete(`/properties/${id}`);
    setMessage('Property removed successfully');
    const propertiesRes = await api.get('/owner/properties');
    setProperties(propertiesRes.data);
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#f5f7fb' }}>
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': { width: drawerWidth, boxSizing: 'border-box', bgcolor: '#0f172a', color: 'white' },
        }}
      >
        <Toolbar>
          <Typography variant="h6" fontWeight={700}>Owner Panel</Typography>
        </Toolbar>
        <List>
          {['overview', 'properties', 'bookings', 'profile'].map((item) => (
            <ListItemButton key={item} onClick={() => setView(item)} selected={view === item} sx={{ color: 'white' }}>
              <ListItemText primary={item.charAt(0).toUpperCase() + item.slice(1)} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>

      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static" color="transparent" elevation={0} sx={{ borderBottom: '1px solid #e5e7eb' }}>
          <Toolbar>
            <Typography variant="h6" fontWeight={700}>Owner Dashboard</Typography>
          </Toolbar>
        </AppBar>

        <Box sx={{ p: { xs: 2, md: 4 } }}>
          {message ? <Alert severity="success" sx={{ mb: 2 }}>{message}</Alert> : null}

          {view === 'overview' && overview ? (
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6} md={3}>
                <Card><CardContent><Typography color="text.secondary">Total Properties</Typography><Typography variant="h4">{overview.totalProperties}</Typography></CardContent></Card>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Card><CardContent><Typography color="text.secondary">Total Bookings</Typography><Typography variant="h4">{overview.totalBookings}</Typography></CardContent></Card>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Card><CardContent><Typography color="text.secondary">Pending Requests</Typography><Typography variant="h4">{overview.pendingRequests}</Typography></CardContent></Card>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Card><CardContent><Typography color="text.secondary">Approved Bookings</Typography><Typography variant="h4">{overview.approvedBookings}</Typography></CardContent></Card>
              </Grid>
            </Grid>
          ) : null}

          {view === 'properties' ? (
            <Card>
              <CardContent>
                <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', md: 'center' }} spacing={2} mb={2}>
                  <Typography variant="h6" fontWeight={700}>Your Properties</Typography>
                  <Button component={Link} to="/properties/new" variant="contained">Add Property</Button>
                </Stack>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Title</TableCell>
                      <TableCell>Location</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {properties.map((property) => (
                      <TableRow key={property._id}>
                        <TableCell>{property.title}</TableCell>
                        <TableCell>{property.location}</TableCell>
                        <TableCell><Chip label={property.status} size="small" /></TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={1}>
                            <Button component={Link} to={`/properties/edit/${property._id}`} size="small" variant="outlined">Edit</Button>
                            <Button size="small" color="error" variant="outlined" onClick={() => removeProperty(property._id)}>Delete</Button>
                          </Stack>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          ) : null}

          {view === 'bookings' ? (
            <Card>
              <CardContent>
                <Typography variant="h6" fontWeight={700} mb={2}>Bookings</Typography>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Tenant</TableCell>
                      <TableCell>Property</TableCell>
                      <TableCell>Status</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {bookings.map((booking) => (
                      <TableRow key={booking._id}>
                        <TableCell>{booking.tenant?.name}</TableCell>
                        <TableCell>{booking.property?.title}</TableCell>
                        <TableCell><Chip label={booking.status} size="small" /></TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          ) : null}

          {view === 'profile' ? (
            <Card>
              <CardContent>
                <Typography variant="h6" fontWeight={700} mb={2}>Profile</Typography>
                <Typography>Name: {user?.name}</Typography>
                <Typography>Email: {user?.email}</Typography>
                <Typography>Role: {user?.role}</Typography>
              </CardContent>
            </Card>
          ) : null}
        </Box>
      </Box>
    </Box>
  );
};

export default OwnerDashboardPage;
