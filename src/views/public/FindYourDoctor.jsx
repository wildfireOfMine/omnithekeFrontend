import React, { useEffect, useState } from 'react'
import CustomBox from '../../components/CustomBox'
import { Avatar, Button, Card, CardContent, Divider, MenuItem, Pagination, TextField, Typography } from '@mui/material'
import { Box, Stack } from '@mui/system'
import { toast } from 'react-toastify'
import { todasAseguradoras, todosDoctores } from '../../store/UserSlice'
import { todasEspecialidades } from '../../store/UserSlice'
import { useDispatch } from 'react-redux'
import CustomProfile from '../../components/CustomProfile';
import CustomButton from '../../components/CustomButton';
import CustomCircular from '../../components/CustomCircular'


const FindYourDoctor = () => {
  const [cargando, setCargando] = useState(false);
  const [datos, setDatos] = useState({
    count: 0,
    next: null,
    previous: null,
    results: []
  });
  const [pagina, setPagina] = useState(1);
  const [especialidad, setEspecialidad] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const [especialidades, setEspecialidades] = useState([]);
  const [aseguradoras, setAseguradoras] = useState([]);
  const [aseguradora, setAseguradora] = useState("");
  const dispatch = useDispatch();

  useEffect(() =>{
    const cargarDatos = async () => {
      setCargando(true);
      try {
        const [doctores, especialidades, aseguradoras] = await Promise.all([
          dispatch(todosDoctores({page: pagina, especialidad: especialidad, search: busqueda, aseguradora: aseguradora})).unwrap(),
          dispatch(todasEspecialidades()).unwrap(),
          dispatch(todasAseguradoras()).unwrap()
        ])
        setDatos(doctores);
        setEspecialidades(especialidades);
        setAseguradoras(aseguradoras)
      } catch (err) {
        console.log("Error", err);
        toast.error("Ha habido un error");
      } finally {
        setCargando(false);
      }
    }
    cargarDatos();
  }, [dispatch, pagina, especialidad, busqueda, aseguradora])
  console.log(datos);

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
          Encuentra tu Doctor
      </Typography>

      <Box component="form">
        
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "2fr 1fr 1fr",
            },
            gap: 2,
            mt: 2,
          }}
        >

          <TextField fullWidth
            label="Nombre del médico" placeholder="Busca por nombre..."
            value={busqueda}
            onChange={(e) => {
              setBusqueda(e.target.value);
              setPagina(1);
            }}
          />

          <TextField select fullWidth
            label="Aseguradora" value={aseguradora}
            onChange={(e) => {
              setAseguradora(e.target.value);
              setPagina(1);
            }}
          >
            <MenuItem value="">
              Todas las aseguradoras
            </MenuItem>
            {aseguradoras.map((asegurador) => (
              <MenuItem
                key={asegurador.id}
                value={asegurador.id}
              >
                {asegurador.nombre}
              </MenuItem>
            ))}
          </TextField>

          <TextField select fullWidth
            label="Especialidad" value={especialidad}
            onChange={(e) => {
              setEspecialidad(e.target.value);
              setPagina(1);
            }}
          >
            <MenuItem value="">
              Todas las especialidades
            </MenuItem>
            {especialidades.map((especia) => (
              <MenuItem
                key={especia.id}
                value={especia.id}
              >
                {especia.nombre}
              </MenuItem>
            ))}
          </TextField>
        </Box>

      </Box>

      <Box sx={{ mt: 6 }}>
        {cargando ? <CustomCircular/> 
        : datos?.results?.length > 0 ? (
          <Box
              sx={{
                  display: "grid",
                  gridTemplateColumns: {
                      xs: "1fr",
                      sm: "repeat(2, 1fr)",
                      lg: "repeat(3, 1fr)",
                  },
                  gap: 3,
                  mt: 3,
              }}
          >
              {datos.results.map((doctor) => (
              <CustomProfile
                key={doctor.id}
                usuario={doctor}
              />
            ))}
          </Box>
      ) : (
          <Typography
            sx={{
              textAlign: "center",
              color: "#6b7280",
              fontSize: "1.1rem",
            }}
          >
            No se han encontrado médicos...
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
        <Pagination count={Math.ceil(datos.count / 6)}
          page={pagina}
          onChange={(e, valor) => {
            setPagina(valor);
          }}
          color="primary" size="large"
        />
      </Box>
    </CustomBox>
  )
}

export default FindYourDoctor
