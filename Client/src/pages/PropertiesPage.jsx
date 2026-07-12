import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  Stack,
  TextField,
  Typography,
  Pagination,
  Skeleton,
  Paper,
} from '@mui/material';
import { Search as SearchIcon, Home as HomeIcon } from '@mui/icons-material';
import api from '../services/api';
import PageShell from '../components/PageShell';

const PropertiesPage = () => {
  const [properties, setProperties] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const pageSize = 6;

  useEffect(() => {
    let active = true;

    const loadProperties = async () => {
      try {
        const response = await api.get(`/properties?search=${search}`);
        if (active) {
          setProperties(response.data);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void loadProperties();

    return () => {
      active = false;
    };
  }, [search]);

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  const paginatedProperties = properties.slice((page - 1) * pageSize, page * pageSize);

  return (
    <PageShell title="Properties" subtitle="Browse and search available homes">
      <Paper elevation={0} sx={{ p: 2, mb: 3, borderRadius: 3, border: 1, borderColor: 'divider' }}>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} alignItems={{ xs: 'stretch', md: 'center' }}>
          <TextField
            fullWidth
            value={search}
            onChange={handleSearch}
            placeholder="Search by title, location or description"
            InputProps={{ startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} /> }}
          />
          <Button component={Link} to="/properties/new" variant="contained" startIcon={<HomeIcon />}>Add Property</Button>
        </Stack>
      </Paper>

      {loading ? (
        <Grid container spacing={3}>
          {Array.from({ length: 6 }).map((_, index) => (
            <Grid item xs={12} md={6} lg={4} key={index}>
              <Card><CardContent><Skeleton variant="text" height={40} /><Skeleton variant="text" width="60%" /><Skeleton variant="rectangular" height={90} /></CardContent></Card>
            </Grid>
          ))}
        </Grid>
      ) : (
        <>
          <Grid container spacing={3}>
            {paginatedProperties.map((property) => (
              <Grid item xs={12} md={6} lg={4} key={property._id}>
                <Card sx={{ height: '100%', borderRadius: 3 }}>
                  <CardContent>
                    <Typography variant="h6" fontWeight={700}>{property.title}</Typography>
                    <Typography color="text.secondary" mb={1}>{property.location}</Typography>
                    <Typography variant="body2" mb={1}>{property.description}</Typography>
                    <Typography fontWeight={600} color="primary">₹{property.rent}</Typography>
                    <Stack direction="row" spacing={1} mt={2} flexWrap="wrap">
                      <Chip label={property.propertyType} size="small" />
                      <Chip label={`${property.bedrooms} Beds`} size="small" />
                      <Chip label={`${property.bathrooms} Baths`} size="small" />
                    </Stack>
                    <Stack direction="row" spacing={1} mt={2}>
                      <Button component={Link} to={`/properties/${property._id}`} variant="outlined" size="small">View</Button>
                      <Button component={Link} to={`/properties/edit/${property._id}`} variant="outlined" size="small">Edit</Button>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          <Stack alignItems="center" mt={4}>
            <Pagination count={Math.max(1, Math.ceil(properties.length / pageSize))} page={page - 1} onChange={(_, newPage) => setPage(newPage + 1)} color="primary" />
          </Stack>
        </>
      )}
    </PageShell>
  );
};

export default PropertiesPage;
