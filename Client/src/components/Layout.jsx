import { useMemo, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  AppBar,
  Box,
  Container,
  CssBaseline,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  useTheme,
  useMediaQuery,
  Stack,
  Button,
  Snackbar,
  Alert,
  Avatar,
  Chip,
} from '@mui/material';
import {
  Home as HomeIcon,
  Login as LoginIcon,
  AppRegistration as RegisterIcon,
  Apartment as ApartmentIcon,
  Dashboard as DashboardIcon,
  Menu as MenuIcon,
  Brightness4 as DarkModeIcon,
  Brightness7 as LightModeIcon,
  Logout as LogoutIcon,
} from '@mui/icons-material';

const drawerWidth = 240;

const Layout = ({ children }) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [mode, setMode] = useState('light');
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const isLoggedIn = Boolean(localStorage.getItem('token'));

  const navItems = useMemo(() => {
    const items = [
      { label: 'Home', to: '/', icon: <HomeIcon /> },
      { label: 'Properties', to: '/properties', icon: <ApartmentIcon /> },
    ];

    if (isLoggedIn && user?.role === 'admin') {
      items.push({ label: 'Admin', to: '/admin', icon: <DashboardIcon /> });
    }
    if (isLoggedIn && user?.role === 'owner') {
      items.push({ label: 'Owner', to: '/owner', icon: <DashboardIcon /> });
    }
    if (isLoggedIn && user?.role === 'tenant') {
      items.push({ label: 'Tenant', to: '/tenant', icon: <DashboardIcon /> });
    }

    if (!isLoggedIn) {
      items.push({ label: 'Login', to: '/login', icon: <LoginIcon /> });
      items.push({ label: 'Register', to: '/register', icon: <RegisterIcon /> });
    }

    return items;
  }, [isLoggedIn, user]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setSnackbarOpen(true);
    navigate('/login');
  };

  const drawerContent = (
    <Box sx={{ height: '100%', bgcolor: theme.palette.background.paper }}>
      <Toolbar>
        <Typography variant="h6" fontWeight={700}>House Rent</Typography>
      </Toolbar>
      <Divider />
      <List>
        {navItems.map((item) => (
          <ListItemButton
            key={item.to}
            component={Link}
            to={item.to}
            selected={location.pathname === item.to}
            onClick={() => setMobileOpen(false)}
          >
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>
      {isLoggedIn ? (
        <>
          <Divider />
          <Box sx={{ p: 2 }}>
            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
              <Avatar>{user?.name?.[0] || 'U'}</Avatar>
              <Box>
                <Typography variant="body2" fontWeight={600}>{user?.name || 'User'}</Typography>
                <Typography variant="caption" color="text.secondary">{user?.role || 'member'}</Typography>
              </Box>
            </Stack>
            <Button fullWidth variant="outlined" startIcon={<LogoutIcon />} onClick={handleLogout}>Logout</Button>
          </Box>
        </>
      ) : null}
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <CssBaseline />
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, bgcolor: theme.palette.background.paper, color: theme.palette.text.primary, boxShadow: 1 }}>
        <Toolbar>
          <IconButton color="inherit" edge="start" onClick={() => setMobileOpen(true)} sx={{ mr: 2, display: { md: 'none' } }}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700 }}>
            House Rent Management
          </Typography>
          <Stack direction="row" spacing={1} alignItems="center">
            <Chip label={isLoggedIn ? `Signed in as ${user?.role || 'user'}` : 'Guest'} size="small" />
            <IconButton color="inherit" onClick={() => setMode(mode === 'light' ? 'dark' : 'light')}>
              {mode === 'light' ? <DarkModeIcon /> : <LightModeIcon />}
            </IconButton>
          </Stack>
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}>
        <Drawer
          variant={isMobile ? 'temporary' : 'permanent'}
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
        >
          {drawerContent}
        </Drawer>
      </Box>

      <Box component="main" sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Toolbar />
        <Container maxWidth="xl" sx={{ py: 4, flexGrow: 1 }}>
          {children}
        </Container>
        <Box component="footer" sx={{ py: 3, px: 2, mt: 'auto', borderTop: 1, borderColor: 'divider', bgcolor: 'background.paper' }}>
          <Typography variant="body2" color="text.secondary" align="center">
            © 2026 House Rent Management System. All rights reserved.
          </Typography>
        </Box>
      </Box>

      <Snackbar open={snackbarOpen} autoHideDuration={3000} onClose={() => setSnackbarOpen(false)}>
        <Alert severity="success" onClose={() => setSnackbarOpen(false)}>Logged out successfully</Alert>
      </Snackbar>
    </Box>
  );
};

export default Layout;
