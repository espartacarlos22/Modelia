import { ReactElement } from 'react';
import { Box } from '@mui/material';

const Dashboard = (): ReactElement => {

  return (
    <>
      <Box display="grid" gridTemplateColumns="repeat(12, 1fr)" gap={3.5}>
        <Box gridColumn={{ 'xs': 'span 12', 'sm': 'span 6', '2xl': 'span 6' }} order={{ 'xs': 0 }}>
          Hola esta es la página inicial
        </Box>
      </Box>
    </>
  );
};

export default Dashboard;
