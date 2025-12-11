import { Box, Typography } from '@mui/material';
import { UiButton } from '@/components/UiButton';

export default function Home(): React.ReactElement {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        gap: 3,
        padding: 3,
      }}
    >
      <Typography variant="h1" component="h1">
        Welcome to Your New Project
      </Typography>
      <Typography variant="h5" component="p" color="text.secondary">
        Start building your application here
      </Typography>
      <UiButton variant="contained" color="primary">
        Get Started
      </UiButton>
    </Box>
  );
}
