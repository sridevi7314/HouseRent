import { useEffect, useMemo, useState } from 'react';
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
  TextField,
  MenuItem,
  Button,
  Chip,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from '@mui/material';
import api from '../services/api';

const drawerWidth = 240;

const TenantDashboardPage = () => {
  const navigate = useNavigate();
  const [view, setView] = useState('browse');
  const [properties, setProperties] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [overview, setOverview] = useState(null);
  const [search, setSearch] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [status, setStatus] = useState('');
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  useEffect(() => {
    if (!user || user.role !== 'tenant') {
      navigate('/login');
      return;
    }

    const loadData = async () => {
      const [propertiesRes, bookingsRes, overviewRes] = await Promise.all([
        api.get('/properties'),
        api.get('/tenant/bookings'),
        api.get('/tenant/overview'),
      ]);

      setProperties(propertiesRes.data);
      setBookings(bookingsRes.data);
      setOverview(overviewRes.data);
    };

    loadData();
  }, [navigate, user]);

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const matchesSearch = `${property.title} ${property.location}`.toLowerCase().includes(search.toLowerCase());
      const matchesType = propertyType ? property.propertyType === propertyType : true;
      const matchesStatus = status ? property.status === status : true;
      return matchesSearch && matchesType && matchesStatus;
    });
  }, [properties, search, propertyType, status]);

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#f5f7fb' }}>
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': { width: drawerWidth, boxSizing: 'border-box', bgcolor: '#1f2937', color: 'white' },
        }}
      >
        <Toolbar>
          <Typography variant="h6" fontWeight={700}>Tenant Panel</Typography>
        </Toolbar>
        <List>
          {['browse', 'bookings', 'profile'].map((item) => (
            <ListItemButton key={item} onClick={() => setView(item)} selected={view === item} sx={{ color: 'white' }}>
              <ListItemText primary={item.charAt(0).toUpperCase() + item.slice(1)} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>

      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static" color="transparent" elevation={0} sx={{ borderBottom: '1px solid #e5e7eb' }}>
          <Toolbar>
            <Typography variant="h6" fontWeight={700}>Tenant Dashboard</Typography>
          </Toolbar>
        </AppBar>

        <Box sx={{ p: { xs: 2, md: 4 } }}>
          {view === 'browse' ? (
            <Box>
              <Grid container spacing={3} mb={3}>
                <Grid item xs={12} sm={6} md={4}>
                  <Card><CardContent><Typography color="text.secondary">Total Bookings</Typography><Typography variant="h4">{overview?.totalBookings || 0}</Typography></CardContent></Card>
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <Card><CardContent><Typography color="text.secondary">Approved</Typography><Typography variant="h4">{overview?.approvedBookings || 0}</Typography></CardContent></Card>
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <Card><CardContent><Typography color="text.secondary">Pending</Typography><Typography variant="h4">{overview?.pendingBookings || 0}</Typography></CardContent></Card>
                </Grid>
              </Grid>

              <Card sx={{ mb: 3 }}>
                <CardContent>
                  <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
                    <TextField label="Search" fullWidth value={search} onChange={(e) => setSearch(e.target.value)} />
                    <TextField select label="Type" value={propertyType} onChange={(e) => setPropertyType(e.target.value)} sx={{ minWidth: 180 }}>
                      <MenuItem value="">All</MenuItem>
                      <MenuItem value="Apartment">Apartment</MenuItem>
                      <MenuItem value="House">House</MenuItem>
                      <MenuItem value="Villa">Villa</MenuItem>
                      <MenuItem value="Studio">Studio</MenuItem>
                    </TextField>
                    <TextField select label="Status" value={status} onChange={(e) => setStatus(e.target.value)} sx={{ minWidth: 180 }}>
                      <MenuItem value="">All</MenuItem>
                      <MenuItem value="available">Available</MenuItem>
                      <MenuItem value="booked">Booked</MenuItem>
                    </TextField>
                  </Stack>
                </CardContent>
              </Card>

              <Grid container spacing={3}>
                {filteredProperties.map((property) => (
                  <Grid item xs={12} md={6} lg={4} key={property._id}>
                    <Card>
                      <CardContent>
                        <Typography variant="h6" fontWeight={700}>{property.title}</Typography>
                        <Typography color="text.secondary">{property.location}</Typography>
                        <Typography variant="body2" mt={1}>{property.description}</Typography>
                        <Typography fontWeight={700} color="primary" mt={1}>₹{property.rent}</Typography>
                        <Stack direction="row" spacing={1} mt={2} flexWrap="wrap">
                          <Chip label={property.propertyType} size="small" />
                          <Chip label={property.status} size="small" />
                        </Stack>
                        <Button component={Link} to={`/properties/${property._id}`} variant="outlined" sx={{ mt: 2 }}>View Details</Button>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Box>
          ) : null}

          {view === 'bookings' ? (
            <Card>
              <CardContent>
                <Typography variant="h6" fontWeight={700} mb={2}>My Bookings</Typography>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Property</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell>Dates</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {bookings.map((booking) => (
                      <TableRow key={booking._id}>
                        <TableCell>{booking.property?.title}</TableCell>
                        <TableCell><Chip label={booking.status} size="small" /></TableCell>
                        <TableCell>{new Date(booking.startDate).toLocaleDateString()} - {new Date(booking.endDate).toLocaleDateString()}</TableCell>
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

export default TenantDashboardPage;
