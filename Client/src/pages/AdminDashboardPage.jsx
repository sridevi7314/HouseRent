import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  AppBar,
  Toolbar,
  Typography,
  Card,
  CardContent,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Button,
  Chip,
  Stack,
  Alert,
} from '@mui/material';
import api from '../services/api';

const drawerWidth = 240;

const AdminDashboardPage = () => {
  const navigate = useNavigate();
  const [view, setView] = useState('overview');
  const [overview, setOverview] = useState(null);
  const [users, setUsers] = useState([]);
  const [properties, setProperties] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState('');

  const user = JSON.parse(localStorage.getItem('user') || 'null');

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/login');
      return;
    }

    const loadData = async () => {
      const [overviewRes, usersRes, propertiesRes, bookingsRes] = await Promise.all([
        api.get('/admin/overview'),
        api.get('/admin/users'),
        api.get('/admin/properties'),
        api.get('/admin/bookings'),
      ]);

      setOverview(overviewRes.data);
      setUsers(usersRes.data);
      setProperties(propertiesRes.data);
      setBookings(bookingsRes.data);
    };

    loadData();
  }, [navigate, user]);

  const approveOwner = async (id) => {
    await api.put(`/admin/users/${id}/approve-owner`);
    setMessage('Owner approved successfully');
    const usersRes = await api.get('/admin/users');
    setUsers(usersRes.data);
  };

  const deleteUser = async (id) => {
    await api.delete(`/admin/users/${id}`);
    setMessage('User deleted successfully');
    const usersRes = await api.get('/admin/users');
    setUsers(usersRes.data);
  };

  const deleteProperty = async (id) => {
    await api.delete(`/admin/properties/${id}`);
    setMessage('Property deleted successfully');
    const propertiesRes = await api.get('/admin/properties');
    setProperties(propertiesRes.data);
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#f5f7fb' }}>
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': { width: drawerWidth, boxSizing: 'border-box', bgcolor: '#111827', color: 'white' },
        }}
      >
        <Toolbar>
          <Typography variant="h6" fontWeight={700}>Admin Panel</Typography>
        </Toolbar>
        <List>
          {['overview', 'users', 'properties', 'bookings'].map((item) => (
            <ListItemButton key={item} onClick={() => setView(item)} selected={view === item} sx={{ color: 'white' }}>
              <ListItemText primary={item.charAt(0).toUpperCase() + item.slice(1)} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>

      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static" color="transparent" elevation={0} sx={{ borderBottom: '1px solid #e5e7eb' }}>
          <Toolbar>
            <Typography variant="h6" fontWeight={700}>House Rent Admin Dashboard</Typography>
          </Toolbar>
        </AppBar>

        <Box sx={{ p: { xs: 2, md: 4 } }}>
          {message ? <Alert severity="success" sx={{ mb: 2 }}>{message}</Alert> : null}

          {view === 'overview' && overview ? (
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6} md={3}>
                <Card><CardContent><Typography color="text.secondary">Total Users</Typography><Typography variant="h4">{overview.users}</Typography></CardContent></Card>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Card><CardContent><Typography color="text.secondary">Owners</Typography><Typography variant="h4">{overview.owners}</Typography></CardContent></Card>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Card><CardContent><Typography color="text.secondary">Tenants</Typography><Typography variant="h4">{overview.tenants}</Typography></CardContent></Card>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Card><CardContent><Typography color="text.secondary">Bookings</Typography><Typography variant="h4">{overview.bookings}</Typography></CardContent></Card>
              </Grid>
            </Grid>
          ) : null}

          {view === 'users' ? (
            <Card>
              <CardContent>
                <Typography variant="h6" fontWeight={700} mb={2}>Users</Typography>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Name</TableCell>
                      <TableCell>Email</TableCell>
                      <TableCell>Role</TableCell>
                      <TableCell>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {users.map((userItem) => (
                      <TableRow key={userItem._id}>
                        <TableCell>{userItem.name}</TableCell>
                        <TableCell>{userItem.email}</TableCell>
                        <TableCell><Chip label={userItem.role} size="small" /></TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={1}>
                            {userItem.role === 'tenant' ? <Button size="small" variant="outlined" onClick={() => approveOwner(userItem._id)}>Approve Owner</Button> : null}
                            <Button size="small" color="error" variant="outlined" onClick={() => deleteUser(userItem._id)}>Delete</Button>
                          </Stack>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          ) : null}

          {view === 'properties' ? (
            <Card>
              <CardContent>
                <Typography variant="h6" fontWeight={700} mb={2}>Properties</Typography>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Title</TableCell>
                      <TableCell>Owner</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {properties.map((property) => (
                      <TableRow key={property._id}>
                        <TableCell>{property.title}</TableCell>
                        <TableCell>{property.owner?.name}</TableCell>
                        <TableCell><Chip label={property.status} size="small" /></TableCell>
                        <TableCell><Button size="small" color="error" variant="outlined" onClick={() => deleteProperty(property._id)}>Delete</Button></TableCell>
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
        </Box>
      </Box>
    </Box>
  );
};

export default AdminDashboardPage;
