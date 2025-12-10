import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';

function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        mt: 5,
        py: 3,
        backgroundColor: '#1976d2',
        color: 'white',
        textAlign: 'center',
      }}
    >
      <Typography variant="body1">
        &copy; 2025 React Challenge. All rights reserved.
      </Typography>
      <Typography variant="body2">
        Follow us on{' '}
        <Link href="#" color="inherit" underline="hover">
          GitHub
        </Link>{' '}
        |{' '}
        <Link href="#" color="inherit" underline="hover">
          LinkedIn
        </Link>
      </Typography>
    </Box>
  );
}

export default Footer;
