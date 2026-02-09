import React from 'react';
import { TextField, Box } from '@mui/material';

const TestPage = () => {
  return (
    <Box sx={{ p: 4 }}>
      <TextField
        label="Test Input"
        variant="outlined"
        size="small"
      />
    </Box>
  );
};

export default TestPage;
