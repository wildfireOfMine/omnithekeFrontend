import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux';
import { deleteDoctor, restaurarDoctor, todasAseguradoras, todasEspecialidades, todosDoctores } from '../../store/UserSlice';
import CustomBox from '../../components/CustomBox';
import { MenuItem, Pagination, TextField, Typography } from '@mui/material';
import { Box } from '@mui/system';
import CustomProfile from '../../components/CustomProfile';
import CustomButton from '../../components/CustomButton';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import CustomCircular from '../../components/CustomCircular';

const DoctorListView = () => {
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
  const navigate = useNavigate();

  useEffect(() => {
    const cargarDatos = async () => {
      setCargando(true);

      try {
        const [doctores, listaEspecialidades, listaAseguradoras] =
          await Promise.all([
            dispatch(todosDoctores({page: pagina, especialidad, search: busqueda, aseguradora})).unwrap(),
            dispatch(todasEspecialidades()).unwrap(),
            dispatch(todasAseguradoras()).unwrap()
          ]);

        setDatos(doctores);
        setEspecialidades(listaEspecialidades);
        setAseguradoras(listaAseguradoras);
      } catch (error) {
        console.error("Error", error);
        toast.error("No se han podido cargar los datos");
      } finally {
        setCargando(false);
      }
    };

    cargarDatos();
  }, [dispatch, pagina, especialidad, busqueda, aseguradora]);
  console.log(datos);

  const handleAnadir = () => {
    navigate("/admin/nuevoDoctor");
  }

  const cargarDoctores = async () => {
    setCargando(true);
      try {
        const respuesta = await dispatch(todosDoctores({page: pagina, especialidad: especialidad, search: busqueda, aseguradora: aseguradora})).unwrap()
        setDatos(respuesta);
      } catch (error) {
        console.error("Error al cargar doctores:", error);
      } finally {
        setCargando(false);
      }
  };

  const handleBorrar = async (id) => {
    console.log("Entra");
    try {
      const respuesta = await dispatch(deleteDoctor(id)).unwrap();
      console.log(respuesta);
      toast.success(respuesta.mensaje);
      await cargarDoctores();
    } catch (error) {
      toast.error("No se ha podido borrar el doctor");
      console.error(error);
    }
  }

  const handleRestaurar = async (id) => {
    console.log("Entra");
    try {
      const respuesta = await dispatch(restaurarDoctor(id)).unwrap();
      console.log(respuesta);
      toast.success("Restaurado con éxito");
      await cargarDoctores();
    } catch (error) {
      toast.error("No se ha podido restaurar el doctor");
      console.error(error);
    }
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
          Lista de Doctores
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
        <Box sx={{ display: "flex", justifyContent: "space-between"}}>
          <CustomButton text="Invitar un doctor" color="white" backgroundColor='#16a34a' onClick={handleAnadir}/>
        </Box>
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
                <CustomProfile key={doctor.id} usuario={doctor} boton={false} adminPdv={true} handleBorrar={handleBorrar} handleRestaurar={handleRestaurar}/>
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

export default DoctorListView
