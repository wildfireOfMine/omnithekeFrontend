import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux';
import { deleteEspecialidad, todasEspecialidadesList } from '../../store/UserSlice';
import CustomBox from '../../components/CustomBox';
import { Box, Button, Pagination, Paper, TextField, Typography } from '@mui/material';
import CustomCard from '../../components/CustomCard';
import CustomButton from '../../components/CustomButton';
import { useNavigate } from 'react-router-dom';
import { Delete, Edit } from '@mui/icons-material';
import { toast } from 'react-toastify';
import CustomCircular from '../../components/CustomCircular';

const SpecialtyListView = () => {
  const [cargando, setCargando] = useState(false);
  const [datos, setDatos] = useState({
    count: 0,
    next: null,
    previous: null,
    results: []
  });
  const [pagina, setPagina] = useState(1);
  const [busqueda, setBusqueda] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() =>{
    const cargarDatos = async () => {
      setCargando(true);
      try {
        await dispatch(todasEspecialidadesList({page: pagina, search: busqueda})).unwrap().then(datos => setDatos(datos));
      } catch (err) {
        console.error("Error", err);
        toast.error("No se han podido cargar los datos");
      } finally {
        setCargando(false);
      }
    }
    cargarDatos();
  }, [dispatch, pagina, busqueda])
  console.log(datos);

  const handleAnadir = () => {
    navigate("/admin/nuevaEspecialidad");
  }

  const cargarEspecialidades = async () => {
    try {
      const respuesta = await dispatch(todasEspecialidadesList({page: pagina, search: busqueda})).unwrap();
      setDatos(respuesta);
    } catch (error) {
      console.error("Error al cargar especialidades:", error);
    }
  };

  const handleBorrar = async (id) => {
    try {
      await dispatch(deleteEspecialidad(id)).unwrap();
      toast.success("Borrado con éxito");
      await cargarEspecialidades();
    } catch (error) {
      toast.error("No se ha podido borrar la especialidad");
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
          Lista de Especialidades
      </Typography>

      <Box component="form">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "1fr",
            },
            gap: 2,
            mt: 2,
          }}
        >

          <TextField fullWidth
            label="Nombre de la especialidad" placeholder="Busca por nombre..."
            value={busqueda}
            onChange={(e) => {
              setBusqueda(e.target.value);
              setPagina(1);
            }}
          />
        </Box>
      </Box>
      
      <Box sx={{ mt: 6 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between"}}>
          <CustomButton text="Añadir una especialidad" color="white" backgroundColor='#16a34a' onClick={handleAnadir}/>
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
              {datos.results.map((especialidad) => (
                <Paper
                  key={especialidad.id}
                  elevation={0}
                  sx={{
                    p: 2,
                    border: "1px solid #e0e5eb",
                    borderRadius: 2,
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    transition: "0.2s",
                    "&:hover": {
                      borderColor: "#1976d2",
                      bgcolor: "#f5f9ff",
                    },
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "space-evenly"
                  }}
                >
                  <Typography
                    variant="caption"
                    sx={{
                      bgcolor: "#e3f2fd",
                      color: "#1565c0",
                      fontWeight: 700,
                      px: 1,
                      py: 0.5,
                      borderRadius: 1,
                    }}
                  >
                    {especialidad.id}
                  </Typography>

                  <Typography variant="body1"
                    sx={{ fontWeight: 600, overflowWrap: "anywhere" }}
                  >
                    {especialidad.nombre}
                  </Typography>
                  <Box>
                  <Button size="small" sx={{ minWidth: "auto", p: 0.5 }} onClick={()=> navigate(`/admin/editarEspecialidad/${especialidad.id}`)}>
                    <Edit fontSize="small" />
                  </Button>

                  <Button size="small" color="error" sx={{ minWidth: "auto", p: 0.5 }} onClick={()=> handleBorrar(especialidad.id)}>
                    <Delete fontSize="small" />
                  </Button>
                  </Box>
                </Paper>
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
            No se han encontrado especialidades...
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

export default SpecialtyListView
