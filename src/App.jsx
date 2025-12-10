import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import Footer from './components/footer';
import Login from './components/login';
import Header from './components/header';
import Signup from './components/signup';
import Car from './components/car';

function App() {
  return (
    <Box>
      <Header />

      <Box sx={{ p: 5 }}>
        <Typography variant="h3" align="center" gutterBottom>
          React Challenge: Material UI
        </Typography>

        <Box sx={{ display: 'flex', gap: 5, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Login />
          <Signup />
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <Car />
        </Box>
      </Box>

      <Footer />
    </Box>
  );
}

export default App;
