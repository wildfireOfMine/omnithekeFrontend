import { Avatar, Button, Card, CardContent, Divider, Typography } from '@mui/material'
import { Box, Stack } from '@mui/system'
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import React from 'react'
import CustomButton from './CustomButton';
import { Block, Business, Delete, Edit } from '@mui/icons-material';

const CustomProfile = ({usuario, boton=true, adminPdv=false, handleBorrar, recepcionista=false, handleRestaurar}) => {
    const navigate = useNavigate();
    console.log(usuario);
  return (
        <Card
            key={usuario.id}
            sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                borderRadius: 4,
                overflow: "hidden",
                transition: "all 0.25s ease",
                border: "1px solid",
                borderColor: "divider",
                "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: 6,
                },
                }}
            >
            <CardContent sx={{
                p: 3,
                flex: 1,
                display: "flex",
                flexDirection: "column",
            }}>
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                        mb: 2.5,
                    }}
                >
                    <Avatar
                        sx={{
                            width: 60,
                            height: 60,
                            fontSize: "1.4rem",
                        }}
                    >
                        {usuario.nombre?.charAt(0)}
                        {usuario.primerApellido?.charAt(0)}
                    </Avatar>

                    <Box>
                        <Typography
                            variant="h6"
                            fontWeight={700}
                        >
                            {usuario.especialidad ? "Dr. " : ""}
                            {usuario.nombre}
                            {usuario.primerApellido ? ` ${usuario.primerApellido}` : ""}
                            
                        </Typography>

                        
                        <Typography
                            variant="body2"
                            color="text.secondary"
                        >
                            { usuario.especialidad 
                            ? <strong>{usuario.nombreEspecialidad || "Médico"}</strong> 
                            : <strong>Recepcionista</strong>}
                            
                        </Typography>
                    </Box>
                    { adminPdv && 
                    <Box>
                        <Button size="small" sx={{ minWidth: "auto", p: 0.5 }} onClick={()=> 
                            navigate(recepcionista ? 
                            `/admin/editarRecepcionista/${usuario.id}`
                            : `/admin/editarDoctor/${usuario.id}`)}>
                            <Edit fontSize="small" />
                        </Button>
                  
                        <Button size="small" color="error" sx={{ minWidth: "auto", p: 0.5 }} onClick={()=> handleBorrar(usuario.id)}>
                            <Delete fontSize="small" />
                        </Button>
                        <Button size="small" color="error" sx={{ minWidth: "auto", p: 0.5 }} onClick={()=> handleRestaurar(usuario.id)}>
                            { !usuario.usuarioActivo && <Block fontSize="small"/>}
                        </Button>
                        
                    </Box>
                    }
                </Box>

                <Divider sx={{ mb: 2 }} />

                    <Stack spacing={1.5} sx={{ minHeight: 85, mb: "10px" }}>
                        {usuario.correo && (
                            <Box
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1.5,
                                }}
                            >
                                <EmailIcon color="action" fontSize="small" />

                                <Typography variant="body2">
                                    {usuario.correo}
                                </Typography>
                            </Box>
                        )}

                        {usuario.telefono && (
                            <Box
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1.5,
                                }}
                            >
                                <PhoneIcon color="action" fontSize="small" />

                                <Typography variant="body2">
                                    {usuario.telefono}
                                </Typography>
                            </Box>
                        )}

                        {usuario.aseguradoras && 
                            <Box
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1.5,
                                }}
                            >
                                <Business color="action" fontSize="small" />

                                <Typography variant="body2">
                                    {usuario.aseguradoras.length > 0 ? usuario.nombreAseguradoras.map((asegurador) => asegurador).join(", ") : "Sin aseguradora"}
                                </Typography>
                            </Box> 
                        }  
                    </Stack>
                          
                    {boton && <Button
                        fullWidth
                        variant="contained"
                        component={RouterLink}
                        to={`/paciente/citas/${usuario.id}`} 
                        sx={{
                            mt: "auto",
                            
                            borderRadius: 2,
                            textTransform: "none",
                            fontWeight: 600,
                        }}
                    >
                        Pedir cita
                    </Button>}
            </CardContent>
        </Card>
  )
}

export default CustomProfile
