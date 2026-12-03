import React, { useEffect, useState } from 'react'
import CustomBox from '../../components/CustomBox'
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { MenuItem, Select, TextField, Typography } from '@mui/material'
import { Box, Grid } from '@mui/system'
import countries from "i18n-iso-countries";
import es from "i18n-iso-countries/langs/es.json";
import { toast } from 'react-toastify';
import { registrarse, todasAseguradoras } from '../../store/UserSlice';
import { useDispatch } from 'react-redux';
import CustomButton from '../../components/CustomButton';

countries.registerLocale(es);

const Register = () => {
  const [sexo, setSexo] = useState("");
  const [tipoDocumento, setTipoDocumento] = useState("");
  const [pais, setPais] = useState("");
  const [aseguradoras, setAseguradoras] = useState([]);
  const [aseguradoraEscogida, setAseguradoraEscogida] = useState([]);
  const [grupoSanguineo, setGrupoSanguineo] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() =>{
      dispatch(todasAseguradoras()).unwrap().then((datos) => setAseguradoras(datos));
  }, [dispatch])

  const paises = Object.entries(
    countries.getNames("es", { select: "official" })
  );

  const handlePais = (e) => {
    setPais(e.target.value);
  };

  const handleSexo = (e) => {
    setSexo(e.target.value);
  }

  const handleTipoDocumento = (e) => {
    setTipoDocumento(e.target.value);
  }

  const handleFormulario = async (e) => {
    e.preventDefault();
    toast.info("Cargando...");
    console.log(e.target);
    const {
        nombre, primerApellido, segundoApellido,
        sexo, fechaNacimiento, tipoDocumento,
        documento, pais, correoElectronico,
        telefono, aseguradora ,contrasena
    } = e.currentTarget;

    if (contrasena.value.length < 8) {
      toast.error("La contraseña tiene que tener 8 caracteres como mínimo");
    } else if (contrasena.value != repetirContrasena.value) {
      toast.error("Las contraseñas no coinciden")
    } else {

      try {
        await dispatch(
          registrarse({
            nombre: nombre.value,
            primerApellido: primerApellido.value,
            segundoApellido: segundoApellido.value,
            sexo: sexo.value,
            fechaNacimiento: fechaNacimiento.value,
            tipoDocumento: tipoDocumento.value,
            documentoIdentidad: documento.value,
            pais: pais.value,
            correo: correoElectronico.value,
            telefono: telefono.value,
            aseguradoras: aseguradoraEscogida.includes("Público") ? [] : aseguradoraEscogida,
            password: contrasena.value,
            grupoSanguineo: grupoSanguineo
            })
          ).unwrap();
          toast.success("Cuenta registrada con éxito. ¡Se ha enviado un correo a tu cuenta para verificarla!");
          console.log("Sesión iniciada");
          navigate("/iniciarSesion");
        } catch (err) {
          console.log(err);
          if (typeof err === "object" && err !== null) {
            Object.entries(err).forEach(([campo, mensajes]) => {
              if (Array.isArray(mensajes)) {
                mensajes.forEach((mensaje) => {
                  toast.error(`${campo}: ${mensaje}`);
                });
              } else {
                toast.error(`${campo}: ${mensajes}`);
              }
            });
          } else {
            toast.error(String(err));
          }
        }
    }
    
    
  }

  return (
    <CustomBox>
      <Box
        sx={{
          width: "100%",
          maxWidth: "980px",
          mx: "auto",
          mt: { xs: 3, md: 6 },
        }}
      >
        <Typography
          variant="h1"
          sx={{
            fontSize: "clamp(2.5rem, 5vw, 4rem)",
            fontWeight: 800,
            color: "#1f2933",
            lineHeight: 1.1,
            textAlign: "center",
            mb: 1,
          }}
        >
          Regístrate
        </Typography>

        <Typography sx={{ textAlign: "center", color: "#6b7280", fontSize: "1rem", mb: 4,}}>Crea tu cuenta de Omnitheke</Typography>

        <Box
          component="form"
          sx={{
            backgroundColor: "#fff",
            borderRadius: "16px",
            padding: {
              xs: "28px 22px",
              sm: "36px",
            },
            boxShadow: "0 8px 30px rgba(0, 0, 0, 0.08)",
            border: "1px solid #e5e7eb",

            display: "flex",
            flexDirection: "column",
            gap: 3,
          }}
          onSubmit={handleFormulario}
        >

          <Grid container spacing={3}>

            <Grid size={{ xs: 12, md: 4 }}>
              <Typography component="label" htmlFor="nombre"
                sx={{
                  display: "block",
                  mb: 1,
                  fontWeight: 600,
                  color: "#374151",
                  textAlign: "left"
                }}
              >
                Nombre
              </Typography>
              <TextField fullWidth type="text" id="nombre" name="nombre"/>
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
              <Typography component="label" htmlFor="primerApellido"
                sx={{
                  display: "block",
                  mb: 1,
                  fontWeight: 600,
                  color: "#374151",
                  textAlign: "left"
                }}
              >
                Primer apellido
              </Typography>
              <TextField fullWidth type="text" id="primerApellido" name="primerApellido"/>
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
              <Typography component="label" htmlFor="segundoApellido"
                sx={{
                  display: "block",
                  mb: 1,
                  fontWeight: 600,
                  color: "#374151",
                  textAlign: "left"
                }}
              >
                Segundo apellido
              </Typography>
              <TextField fullWidth type="text" id="segundoApellido" name="segundoApellido"/>
            </Grid>

            <Grid size={{ xs: 12, md: 12 }}>
              <Typography component="label" htmlFor="contrasena"
                sx={{
                  display: "block",
                  mb: 1,
                  fontWeight: 600,
                  color: "#374151",
                  textAlign: "left"
                }}
              >
                Contraseña
              </Typography>
              <TextField fullWidth type="password" id="contrasena" name="contrasena"/>
            </Grid>

            <Grid size={{ xs: 12, md: 12 }}>
              <Typography component="label" htmlFor="repetirContrasena"
                sx={{
                  display: "block",
                  mb: 1,
                  fontWeight: 600,
                  color: "#374151",
                  textAlign: "left"
                }}
              >
                Repetir contraseña
              </Typography>
              <TextField fullWidth type="password" id="repetirContrasena" name="repetirContrasena"/>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Typography component="label" htmlFor="sexo"
                sx={{
                  display: "block",
                  mb: 1,
                  fontWeight: 600,
                  color: "#374151",
                  textAlign: "left"
                }}
              >
                Sexo
              </Typography>
              <Select fullWidth value={sexo} id="sexo" name="sexo" onChange={handleSexo} displayEmpty>
                <MenuItem value="" disabled>Selecciona una opción</MenuItem>
                <MenuItem value="V">Varón</MenuItem>
                <MenuItem value="M">Mujer</MenuItem>
              </Select>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Typography component="label" htmlFor="fechaNacimiento"
                sx={{
                  display: "block",
                  mb: 1,
                  fontWeight: 600,
                  color: "#374151",
                  textAlign: "left"
                }}
              >
                Fecha de Nacimiento
              </Typography>

              <TextField fullWidth type="date" id="fechaNacimiento" name="fechaNacimiento"/>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Typography component="label" htmlFor="tipoDocumento"
                sx={{
                  display: "block",
                  mb: 1,
                  fontWeight: 600,
                  color: "#374151",
                  textAlign: "left"
                }}
              >
                Tipo de Documento
              </Typography>
              <Select fullWidth value={tipoDocumento} id="tipoDocumento" name="tipoDocumento" onChange={handleTipoDocumento} displayEmpty>
                <MenuItem value="" disabled>Selecciona una opción</MenuItem>
                <MenuItem value="DNI">DNI</MenuItem>
                <MenuItem value="NIE">NIE</MenuItem>
              </Select>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Typography component="label" htmlFor="documento"
                sx={{
                  display: "block",
                  mb: 1,
                  fontWeight: 600,
                  color: "#374151",
                  textAlign: "left"
                }}
              >
                Documento
              </Typography>
              <TextField fullWidth type="text" id="documento" name="documento" />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Typography
                component="label"
                htmlFor="fechaNacimiento"
                sx={{
                  display: "block",
                  mb: 1,
                  fontWeight: 600,
                  color: "#374151",
                  textAlign: "left"
                }}
              >
                País
              </Typography>
               <Select fullWidth id="pais" name="pais" value={pais} onChange={handlePais} displayEmpty>
                  <MenuItem value="" disabled>Selecciona un país</MenuItem>
                  {paises.map(([codigo, nombre]) => (
                    <MenuItem key={codigo} value={nombre}>
                      {nombre}
                    </MenuItem>
                  ))}
              </Select>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Typography component="label" htmlFor="correoElectronico"
                sx={{
                  display: "block",
                  mb: 1,
                  fontWeight: 600,
                  color: "#374151",
                  textAlign: "left"
                }}
              >
                Correo electrónico
              </Typography>
              <TextField fullWidth type="email" id="correoElectronico" name="correoElectronico" />
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
              <Typography component="label" htmlFor="telefono"
                sx={{
                  display: "block",
                  mb: 1,
                  fontWeight: 600,
                  color: "#374151",
                  textAlign: "left"
                }}
              >
                Teléfono
              </Typography>
              <TextField fullWidth type="tel" id="telefono" name="telefono"/>
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
              <Typography component="label" htmlFor="aseguradora"
                sx={{
                  display: "block",
                  mb: 1,
                  fontWeight: 600,
                  color: "#374151",
                  textAlign: "left"
                }}
              >
                Aseguradora
              </Typography>

              <TextField select fullWidth
                slotProps={{select: {multiple: true}}}
                value={aseguradoraEscogida}
                onChange={(e) => {
                  const seleccion = e.target.value;

                  if (seleccion.includes("Público")) {
                    setAseguradoraEscogida(["Público"]);
                  } else {
                    setAseguradoraEscogida(
                      seleccion.filter((valor) => valor !== "Público")
                    );
                  }
                }}
              >
                <MenuItem value="Público">
                  Público
                </MenuItem>
                {aseguradoras.map((asegur) => (
                  <MenuItem
                    key={asegur.id}
                    value={asegur.id}
                  >
                    {asegur.nombre}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
              <Typography component="label" htmlFor="aseguradora"
                sx={{
                  display: "block",
                  mb: 1,
                  fontWeight: 600,
                  color: "#374151",
                  textAlign: "left"
                }}
              >
                Grupo Sanguíneo
              </Typography>

               <TextField
                select
                fullWidth
                id="grupoSanguineo"
                name="grupoSanguineo"
                value={grupoSanguineo}
                onChange={(e) => {
                  setGrupoSanguineo(e.target.value);
                }}
              >
                <MenuItem value="">No especificado</MenuItem>
                <MenuItem value="A+">A+</MenuItem>
                <MenuItem value="A-">A-</MenuItem>
                <MenuItem value="B+">B+</MenuItem>
                <MenuItem value="B-">B-</MenuItem>
                <MenuItem value="AB+">AB+</MenuItem>
                <MenuItem value="AB-">AB-</MenuItem>
                <MenuItem value="O+">O+</MenuItem>
                <MenuItem value="O-">O-</MenuItem>

              </TextField>
            </Grid>

          </Grid>

        

          <CustomButton color="#fff" text="Registrarme" backgroundColor="#2563eb" type="submit"/>

          <Box
            sx={{
              textAlign: "center",
              pt: 1,
              borderTop: "1px solid #e5e7eb",
            }}
          >
            <Typography
              component={RouterLink}
              to="/iniciarSesion"
              sx={{
                display: "inline-block",
                mt: 2,
                color: "#374151",
                textDecoration: "none",
                fontSize: "0.95rem",
                transition: "color 0.5s ease",
                "&:hover": {
                  color: "#2563eb",
                },
              }}
            >
              ¿Ya tienes una cuenta? <strong>Inicia sesión</strong>
            </Typography>
          </Box>

        </Box>
      </Box>
    </CustomBox>
  )
}

export default Register
