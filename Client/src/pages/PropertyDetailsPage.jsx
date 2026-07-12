import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Box, Button, Card, CardContent, Chip, Stack, Typography, Skeleton, Divider } from '@mui/material';
import { ArrowBack, Hotel as HotelIcon } from '@mui/icons-material';
import api from '../services/api';
import PageShell from '../components/PageShell';

const PropertyDetailsPage = () => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProperty = async () => {
      const response = await api.get(`/properties/${id}`);
      setProperty(response.data);
      setLoading(false);
    };

    loadProperty();
  }, [id]);

  return (
    <PageShell title="Property Details" subtitle="Explore the property and proceed with booking">
      {loading ? (
        <Card><CardContent><Skeleton variant="text" height={50} /><Skeleton variant="text" width="60%" /><Skeleton variant="rectangular" height={120} /></CardContent></Card>
      ) : property ? (
        <Card sx={{ borderRadius: 3 }}>
          <CardContent>
            <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" spacing={2} mb={2}>
              <Box>
                <Typography variant="h4" fontWeight={700}>{property.title}</Typography>
                <Typography color="text.secondary">{property.location}</Typography>
              </Box>
              <Chip icon={<HotelIcon />} label={property.propertyType} color="primary" />
            </Stack>
            <Divider sx={{ mb: 2 }} />
            <Typography paragraph>{property.description}</Typography>
            <Typography fontWeight={700} color="primary" mb={2}>₹{property.rent} / month</Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" mb={2}>
              <Chip label={`${property.bedrooms} Beds`} />
              <Chip label={`${property.bathrooms} Baths`} />
              <Chip label={property.status} />
            </Stack>
            <Typography variant="subtitle1" fontWeight={600}>Amenities</Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" mt={1} mb={2}>
              {property.amenities?.map((item) => <Chip key={item} label={item} />)}
            </Stack>
            <Stack direction="row" spacing={2}>
              <Button component={Link} to="/properties" variant="outlined" startIcon={<ArrowBack />}>Back</Button>
              <Button component={Link} to={`/properties/${property._id}/book`} variant="contained">Book Now</Button>
            </Stack>
          </CardContent>
        </Card>
      ) : null}
    </PageShell>
  );
};

export default PropertyDetailsPage;
