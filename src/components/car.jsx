import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import CardActionArea from '@mui/material/CardActionArea';

function Car() {
  return (
    <Card sx={{ width: 300, mt: 3 }}>
      <CardActionArea>
        <CardContent>
          <Typography variant="h6">Car Component</Typography>
          <Typography>Model: Toyota</Typography>
          <Typography>Year: 2024</Typography>
        </CardContent>
      </CardActionArea>
      <Button variant="contained" sx={{ m: 1 }}>
        Details
      </Button>
    </Card>
  );
}

export default Car;
