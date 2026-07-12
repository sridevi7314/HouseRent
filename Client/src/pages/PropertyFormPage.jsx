import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import {
  Box,
  Button,
  Card,
  CardContent,
  MenuItem,
  Stack,
  TextField,
  Typography,
  Alert,
  Snackbar,
} from '@mui/material';
import { HomeWork } from '@mui/icons-material';
import api from '../services/api';
import PageShell from '../components/PageShell';

const initialState = {
  title: '',
  description: '',
  location: '',
  rent: '',
  propertyType: 'Apartment',
  bedrooms: '',
  bathrooms: '',
  amenities: '',
  images: '',
  status: 'available',
};

const PropertyFormPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [form, setForm] = useState(initialState);
  const [error, setError] = useState('');
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const isEdit = Boolean(id);

  useEffect(() => {
    const loadProperty = async () => {
      if (!id) return;
      const response = await api.get(`/properties/${id}`);
      setForm({
        ...response.data,
        amenities: response.data.amenities?.join(', ') || '',
        images: response.data.images?.join(', ') || '',
      });
    };

    loadProperty();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const payload = {
      ...form,
      rent: Number(form.rent),
      bedrooms: Number(form.bedrooms),
      bathrooms: Number(form.bathrooms),
      amenities: form.amenities.split(',').map((item) => item.trim()).filter(Boolean),
      images: form.images.split(',').map((item) => item.trim()).filter(Boolean),
    };

    try {
      if (isEdit) {
        await api.put(`/properties/${id}`, payload);
      } else {
        await api.post('/properties', payload);
      }
      setSnackbarOpen(true);
      setTimeout(() => navigate('/properties'), 500);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save property');
    }
  };

  return (
    <PageShell title={isEdit ? 'Edit Property' : 'Create Property'} subtitle="Manage property details with a polished experience">
      <Card sx={{ maxWidth: 760, mx: 'auto', borderRadius: 3 }}>
        <CardContent>
          <Stack direction="row" spacing={1} alignItems="center" mb={2}>
            <HomeWork color="primary" />
            <Typography variant="h6" fontWeight={700}>{isEdit ? 'Update property information' : 'Add a new property'}</Typography>
          </Stack>
          {error ? <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert> : null}

          <Box component="form" onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <TextField label="Title" name="title" fullWidth required value={form.title} onChange={handleChange} />
              <TextField label="Description" name="description" multiline rows={3} fullWidth required value={form.description} onChange={handleChange} />
              <TextField label="Location" name="location" fullWidth required value={form.location} onChange={handleChange} />
              <TextField label="Rent" name="rent" type="number" fullWidth required value={form.rent} onChange={handleChange} />
              <TextField select label="Property Type" name="propertyType" fullWidth value={form.propertyType} onChange={handleChange}>
                <MenuItem value="Apartment">Apartment</MenuItem>
                <MenuItem value="House">House</MenuItem>
                <MenuItem value="Villa">Villa</MenuItem>
                <MenuItem value="Studio">Studio</MenuItem>
              </TextField>
              <TextField label="Bedrooms" name="bedrooms" type="number" fullWidth required value={form.bedrooms} onChange={handleChange} />
              <TextField label="Bathrooms" name="bathrooms" type="number" fullWidth required value={form.bathrooms} onChange={handleChange} />
              <TextField label="Amenities" name="amenities" fullWidth helperText="Comma separated values" value={form.amenities} onChange={handleChange} />
              <TextField label="Image URLs" name="images" fullWidth helperText="Comma separated image URLs" value={form.images} onChange={handleChange} />
              <TextField select label="Status" name="status" fullWidth value={form.status} onChange={handleChange}>
                <MenuItem value="available">Available</MenuItem>
                <MenuItem value="booked">Booked</MenuItem>
              </TextField>
              <Stack direction="row" spacing={2}>
                <Button type="submit" variant="contained">Save</Button>
                <Button component={Link} to="/properties" variant="outlined">Cancel</Button>
              </Stack>
            </Stack>
          </Box>
        </CardContent>
      </Card>

      <Snackbar open={snackbarOpen} autoHideDuration={3000} onClose={() => setSnackbarOpen(false)}>
        <Alert severity="success" onClose={() => setSnackbarOpen(false)}>{isEdit ? 'Property updated successfully' : 'Property created successfully'}</Alert>
      </Snackbar>
    </PageShell>
  );
};

export default PropertyFormPage;
