import { Typography } from '@mui/material'
import { Box } from '@mui/system'
import React from 'react'
import CustomBox from '../../components/CustomBox'

const ExistingAppointment = () => {
  return (
    <CustomBox>
      <Box component="div" sx={{
        textAlign: "center"
      }}>
        <Typography sx={{
          fontSize: "clamp(1.6rem, 4vw, 2.2rem)",
          color: "#1f2933",
          margin: "12px",
          fontWeight: 800
        }}>¡Ya tienes una cita!</Typography>

            <Typography 
                sx={{ 
                    textAlign: "center", 
                    color: "#6b7280", 
                    fontSize: "1rem", 
                    mb: 4,}}
            >
                Si quieres hacer una nueva cita con este doctor, cancela la cita ya existente o espera a que se complete. 
            </Typography>
          <Box
            component="img"
            src='/advertencia.png'
            alt='Advertencia'
            sx={{ 
              width: { xs: "50%", sm: "50%", md: "50%", }, 
              maxWidth: "100%", 
              height: "auto", 
            }}
          />
      </Box>
    </CustomBox>
  )
}

export default ExistingAppointment
