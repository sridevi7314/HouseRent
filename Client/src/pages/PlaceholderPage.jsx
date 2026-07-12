import { Box, Typography } from '@mui/material';

const PlaceholderPage = ({ title }) => (
  <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: '#f5f7fb' }}>
    <Typography variant="h4" fontWeight={700}>{title}</Typography>
  </Box>
);

export default PlaceholderPage;
