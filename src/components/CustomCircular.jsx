import { CircularProgress } from '@mui/material'
import { Box } from '@mui/system'
import React from 'react'

const CustomCircular = () => {
  return (
    <Box
      sx={{
        padding: "10px",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <CircularProgress size="clamp(50px, 12vw, 120px)" thickness={2}/>
    </Box>
  );
}

export default CustomCircular
