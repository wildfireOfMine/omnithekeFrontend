import React, { useEffect, useRef, useState } from 'react'
import { misCitasDoctorHoy } from '../../store/AppointmentSlice';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import CustomBox from '../../components/CustomBox';
import { Box, Card, Chip, Divider, Pagination, TextField, Typography } from '@mui/material';
import CustomButton from '../../components/CustomButton';
import dayjs from "dayjs"
import 'dayjs/locale/es';
import { Stack } from '@mui/system';
import { toast } from 'react-toastify';
import CustomCircular from '../../components/CustomCircular';

const TodaysAppointments = () => {
  const nombresEstado = {
    pendiente: "Pendiente",
    confirmada: "Confirmada",
    completada: "Completada",
    cancelada: "Cancelada",
    no_asistio: "No asistió",
  };

  const coloresEstado = {
    confirmada: "info",
    completada: "success",
    pendiente: "secondary",
    cancelada: "error",
    no_asistio: "error"
  };

  const [cargando, setCargando] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [datos, setDatos] = useState({
      count: 0,
      next: null,
      previous: null,
      results: []
  });
  const [pagina, setPagina] = useState(1);
  const [busqueda, setBusqueda] = useState("");

  const cargarDatos = async () => {
      setCargando(true);
      try {
        await dispatch(misCitasDoctorHoy({page: pagina, search: busqueda})).unwrap().then((datos) => setDatos(datos)); 
      } catch (err) {
        console.log("Error", err);
        toast.error("Ha habido un problema");
      } finally {
        setCargando(false);
      }
  }

  useEffect(() => {
    cargarDatos();
  }, [dispatch, pagina, busqueda])
  console.log(datos);

  const socket = useRef(null);
  const session = useSelector((state) => state.users.session?.token)
  const REDIS_URL_REACT = import.meta.env.VITE_REDIS_URL_REACT;

  useEffect(() => {
      const websocket = new WebSocket(`${REDIS_URL_REACT}/ws/citasDoctor/?token=${encodeURIComponent(session)}`);

      socket.current = websocket;

      websocket.onopen = () => console.log("Conectado");

      websocket.onmessage = (e) => {
          const mensaje = JSON.parse(e.data);

          if (mensaje.tipo === "cita_aprobada") {
              console.log("NUEVO LISTADO");
              toast.info("Nueva cita por confirmar");
              cargarDatos();
          }
      };

      websocket.onerror = (error) => console.error("Error WebSocket:", error);

      websocket.onclose = (event) => console.log("WebSocket cerrado:", event.code);

      return () => {
          websocket.close();
          socket.current = null;
      };
  }, [session]);

  const handleCustomButton = (id) => {
    navigate(`/doctor/nuevaConsulta/${id}`)
  }
  return (
    <CustomBox>
        <Typography
        variant="h1"
        sx={{
          fontSize: "clamp(2rem, 4vw, 2.8rem)",
          fontWeight: 800,
          color: "#1f2933",
          margin: "12px",
        }}
        >
          Mis Citas de Hoy
        </Typography>

        <Box sx={{ gap: 2, mt: 2}}>

          <TextField fullWidth
            label="Nombre del paciente" placeholder="Busca por nombre..."
            value={busqueda}
            onChange={(e) => {
              setBusqueda(e.target.value);
              setPagina(1);
            }}
          />
        </Box>

        <Box sx={{ mt: 6 }}>
            {cargando ? <CustomCircular/> 
            : datos?.results?.length > 0 ? (
            <Box
                sx={{
                    
                    gridTemplateColumns: {
                        xs: "1fr",
                        sm: "repeat(2, 1fr)",
                        lg: "repeat(3, 1fr)",
                    },
                    gap: 3,
                    mt: 3,
                    alignItems: "start",
                }}
            >
                {datos.results.map((consulta) => 
                  <Card
                    key={consulta.id}
                    sx={{
                      p: 2, borderRadius: 3,
                      width: "100%", margin: "10px",
                      border: "1px solid black"
                    }}
                  >
                    <Stack spacing={1.5}>
                      <Stack direction="row" sx={{ justifyContent:"space-between", alignItems:"center"}}>
                        <Stack direction="row" spacing={2} sx={{ alignItems:"center"}}>
                          <Typography fontWeight={700}>
                            {dayjs(consulta.fechaInicio).format("HH:mm")} {" - "} {dayjs(consulta.fechaFin).format("HH:mm")}
                          </Typography>

                          <Chip label={nombresEstado[consulta.estado] || consulta.estado} size="small" color={coloresEstado[consulta.estado]}/>
                        </Stack>

                        <Typography variant="caption" color="text.secondary">Cita #{consulta.id}</Typography>
                      </Stack>

                      <Divider />

                      <Stack direction={{ xs: "column", md: "row" }} spacing={3}   
                      sx={{ alignItems: { xs: "flex-start", md: "center", }, justifyContent: "space-around"} } >
                        <Box flex={1}>
                          <Typography variant="caption" color="text.secondary">Paciente</Typography>
                          <Typography fontWeight={600}>{consulta.pacienteNombre}</Typography>
                        </Box>

                        <Box flex={1}>
                          <Typography variant="caption" color="text.secondary">Doctor</Typography>
                          <Typography fontWeight={600}>{consulta.doctorNombre}</Typography>
                        </Box>

                        <Box flex={1}>
                          <Typography variant="caption" color="text.secondary">Motivo
                          </Typography>
                          <Typography fontWeight={600}>{consulta.motivo}</Typography>
                        </Box>

                        <Box flex={1}>
                          <Typography variant="caption" color="text.secondary">Fecha</Typography>
                          <Typography fontWeight={600}>{dayjs(consulta.fechaInicio).format("DD/MM/YYYY")}</Typography>
                        </Box>
                      </Stack>

                      <Divider />

                      <Stack direction="row" sx={{ justifyContent:"space-between", alignItems:"center"}}>
                        <Typography variant="caption" color="text.secondary">Calendario #{consulta.calendario}</Typography>
                        <CustomButton text="Crear consulta" onClick={() => handleCustomButton(consulta.id)} disabled={consulta.estado != "confirmada"}/>
                      </Stack>

                    </Stack>
                  </Card>)
                }
            </Box>
        ) : (
            <Typography
                sx={{
                textAlign: "center",
                color: "#6b7280",
                fontSize: "1.1rem",
                }}
            >
                No se han encontrado citas para hoy...
            </Typography>
            )}
        </Box>
      

    <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          mt: 5,
          mb: 3,
        }}
      >
        <Pagination count={Math.ceil(datos.count / 6)} page={pagina}
          onChange={(e, valor) => {
            setPagina(valor);
          }}
          color="primary" size="large"
        />
      </Box>
      
    </CustomBox>
  )
}

export default TodaysAppointments
