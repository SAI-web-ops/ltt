import { Box, Typography, Button } from '@mui/material';

export default function TestComponent() {
  return (
    <Box sx={{ p: 4, textAlign: 'center' }}>
      <Typography variant="h4" gutterBottom>
        🎉 LT Fault Detection Demo is Working!
      </Typography>
      <Typography variant="body1" sx={{ mb: 2 }}>
        If you can see this message, the app is loading correctly.
      </Typography>
      <Button variant="contained" onClick={() => alert('Button works!')}>
        Test Button
      </Button>
    </Box>
  );
}