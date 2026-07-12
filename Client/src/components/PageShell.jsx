import { Box, Paper, Stack, Typography, Divider } from '@mui/material';

const PageShell = ({ title, subtitle, children }) => (
  <Box>
    <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, mb: 3, borderRadius: 3, bgcolor: 'background.paper' }}>
      <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', md: 'center' }} spacing={1}>
        <Box>
          <Typography variant="h4" fontWeight={700}>{title}</Typography>
          <Typography color="text.secondary">{subtitle}</Typography>
        </Box>
      </Stack>
    </Paper>
    <Divider sx={{ mb: 3 }} />
    {children}
  </Box>
);

export default PageShell;
