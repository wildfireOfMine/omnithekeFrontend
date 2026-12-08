import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { toast } from "react-toastify";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

const initialState = {
  session: JSON.parse(localStorage.getItem("sesionActual")) || {},
  loading: false,
  error: null,
};

export const login = createAsyncThunk(
  "user/login",
  async (credentials, { rejectWithValue }) => {
    try {
      console.log(credentials);
      const respuesta = await axios.post(`${BACKEND_URL}users/api/login/`, {
        username: credentials.documentoValor,
        password: credentials.contrasenaValor,
      });
      console.log("LA RESPUESTA", respuesta);
      const informacionSesion = {
        documento: respuesta.data.documento,
        nombre: respuesta.data.nombre,
        email: respuesta.data.correo,
        token: respuesta.data.access,
        rol: respuesta.data.rol
      };
      console.log("SESIÓN ACTUAL", informacionSesion);
      localStorage.setItem("sesionActual", JSON.stringify(informacionSesion));
      return informacionSesion;
    } catch (err) {
      console.log(err);
      console.log("ESTATUS:", err.response?.status);
      console.log("RESPUESTA:", err.response?.data);
      return rejectWithValue(err.response?.data || "Inicio fallido");
    }
  }
);

export const registrarse = createAsyncThunk(
  "user/register",
  async (user, { rejectWithValue }) => {
    console.log(user);
    try {
      const respuesta = await axios.post(`${BACKEND_URL}users/api/registrarse/`, user);
    } catch (err) {
      console.log(err);
      return rejectWithValue(err.response?.data || "Registro fallido");
    }
  }
);

export const confirmarCuenta = createAsyncThunk(
  "user/confirmarCuenta",
  async ({uid, token}, { rejectWithValue }) => {
    try {
      const respuesta = await axios.post(`${BACKEND_URL}users/api/confirmarCuenta/`, {uid, token});
      console.log(respuesta);

      return respuesta.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "No se ha podido confirmar la cuenta");
    }
  }
)

export const solicitarRecuperacion = createAsyncThunk(
  "user/solicitarRecuperacion",
  async (credentials, { rejectWithValue }) => {
    try{
    const respuesta = await axios.post(`${BACKEND_URL}users/api/solicitarRecuperacion/`, {
        documento: credentials.documento,
      });
    console.log(respuesta);
    } catch (error) {
        return rejectWithValue(error.response?.data || "No se ha podido solicitarlo");
    }
  }
)

export const restablecerContrasena = createAsyncThunk(
  "user/restablecerContrasena",
  async ({uid, token, contrasena}, { rejectWithValue }) => {
    try{
    const respuesta = await axios.post(`${BACKEND_URL}users/api/restablecerContrasena/`, {uid, token, contrasena});
    console.log(respuesta);
    

    } catch (error) {
        return rejectWithValue(error.response?.data || "No se ha podido restablecer la contraseña");
    }
  }
)






export const todosDoctores = createAsyncThunk(
  "user/todosDoctores",
  async ({ page = 1, especialidad = "", search = "", aseguradora = "" }, { rejectWithValue }) => {
        try {
            const params = new URLSearchParams();

            params.append("page", page);

            if (especialidad) {
                params.append("especialidad", especialidad);
            }

            if (search) {
                params.append("search", search);
            }

            if (aseguradora) {
                params.append("aseguradoras", aseguradora);
            }

            const respuesta = await axios.get(
                `${BACKEND_URL}users/api/todosDoctores/?${params.toString()}`
            );

            return respuesta.data;

        } catch (error) {
            return rejectWithValue(
                error.response?.data || error.message
            );
        }
  }
);

export const registrarseDoctor = createAsyncThunk(
  "user/registerDoctor",
  async (doctor, { rejectWithValue }) => {
    console.log(doctor);
    try {
      const respuesta = await axios.post(`${BACKEND_URL}users/api/registrarseDoctor/`, doctor);
    } catch (err) {
      console.log(err);
      return rejectWithValue(err.response?.data || "Registro fallido");
    }
  }
);

export const getDoctor = createAsyncThunk(
  "user/getDoctor",
  async (doctorPk, { rejectWithValue, getState }) => {
    try {
      const state = getState();
      const session = state.users.session;
      const respuesta = await axios.get(`${BACKEND_URL}users/api/getDoctor/${doctorPk}/`, {
        headers: {
          Authorization: `Bearer ${session.token}`
        }
      });

      return respuesta.data
    } catch (error) {
      return rejectWithValue({status: error.response?.status, data: error.response?.data,});
    }
  }
);

export const putDoctor = createAsyncThunk(
  "user/putDoctor",
  async ({doctorPk, doctor}, { rejectWithValue, getState }) => {
    try {
      const state = getState();
      const session = state.users.session;
      const respuesta = await axios.put(`${BACKEND_URL}users/api/putDoctor/${doctorPk}/`, doctor, {
        headers: {
          Authorization: `Bearer ${session.token}`
        }
      });

      return respuesta.data
    } catch (error) {
      return rejectWithValue(error.response?.data || "No se ha podido extraer el doctor");
    }
  }
);

export const deleteDoctor = createAsyncThunk(
  "user/deleteDoctor",
  async (doctorPk, { rejectWithValue, getState }) => {
    try {
      const state = getState();
      const session = state.users.session;
      const respuesta = await axios.delete(`${BACKEND_URL}users/api/deleteDoctor/${doctorPk}/`, {
        headers: {
          Authorization: `Bearer ${session.token}`
        }
      });
      console.log(respuesta);
      return respuesta.data
    } catch (error) {
      return rejectWithValue(error.response?.data || "No se ha podido extraer el doctor");
    }
  }
);

export const restaurarDoctor = createAsyncThunk(
  "user/restaurarDoctor",
  async (doctorPk, { rejectWithValue, getState }) => {
    try {
      const state = getState();
      const session = state.users.session;
      const respuesta = await axios.patch(`${BACKEND_URL}users/api/restaurarDoctor/${doctorPk}/`, {}, {
        headers: {
          Authorization: `Bearer ${session.token}`
        }
      });
      console.log(respuesta);
      return respuesta.data
    } catch (error) {
      return rejectWithValue(error.response?.data || "No se ha podido extraer el doctor");
    }
  }
);





export const todasEspecialidades = createAsyncThunk(
  "user/todasEspecialidades",
  async (credentials, { rejectWithValue }) => {
    try {
      const respuesta = await axios.get(`${BACKEND_URL}users/api/especialidades/`);
      
      return respuesta.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "No se han podido extraer especialidades");
    }
  }
);

export const todasEspecialidadesList = createAsyncThunk(
  "user/todasEspecialidadesList",
  async ({ page = 1, search = "" }, { rejectWithValue, getState }) => {
        try {
            const params = new URLSearchParams();
            const state = getState();
            const session = state.users.session;

            params.append("page", page);

            if (search) {
                params.append("search", search);
            }

            const respuesta = await axios.get(
                `${BACKEND_URL}users/api/especialidadesList/?${params.toString()}`, {
                  headers: {
                    Authorization: `Bearer ${session.token}`
                  }
                }
            );

            return respuesta.data;

        } catch (error) {
            return rejectWithValue(
                error.response?.data || error.message
            );
        }
  }
);

export const getEspecialidad = createAsyncThunk(
  "user/getEspecialidad",
  async (especialidadId, { rejectWithValue, getState }) => {
    try{
      const state = getState();
      const session = state.users.session;
      console.log(especialidadId);
      const respuesta = await axios.get(`${BACKEND_URL}users/api/getEspecialidad/${especialidadId}/`, {
          headers: {
            Authorization: `Bearer ${session.token}`
          }
      });
    console.log(respuesta);
    return respuesta.data;
    
    } catch (error) {
        return rejectWithValue(error.response?.data || "No se ha podido extraer el doctor");
    }
  }
)

export const postEspecialidad = createAsyncThunk(
  "user/postEspecialidad",
  async (especialidad, { rejectWithValue, getState }) => {
    try{
      const state = getState();
      const session = state.users.session;
      console.log(especialidad);
      const respuesta = await axios.post(`${BACKEND_URL}users/api/postEspecialidad/`, especialidad, {
          headers: {
            Authorization: `Bearer ${session.token}`
          }
      });
    console.log(respuesta);
    } catch (error) {
        return rejectWithValue(error.response?.data || "No se ha podido extraer el doctor");
    }
  }
)

export const putEspecialidad = createAsyncThunk(
  "user/putEspecialidad",
  async (especialidad, { rejectWithValue, getState }) => {
    try{
      const state = getState();
      const session = state.users.session;
      console.log(especialidad);
      const respuesta = await axios.put(`${BACKEND_URL}users/api/putEspecialidad/${especialidad.id}/`, especialidad, {
          headers: {
            Authorization: `Bearer ${session.token}`
          }
      });
    console.log(respuesta);
    } catch (error) {
        return rejectWithValue(error.response?.data || "No se ha podido extraer el doctor");
    }
  }
)

export const deleteEspecialidad = createAsyncThunk(
  "user/deleteEspecialidad",
  async (especialidadId, { rejectWithValue, getState }) => {
    try{
      const state = getState();
      const session = state.users.session;
      console.log(especialidadId);
      const respuesta = await axios.delete(`${BACKEND_URL}users/api/deleteEspecialidad/${especialidadId}/`, {
          headers: {
            Authorization: `Bearer ${session.token}`
          }
      });
    console.log(respuesta);
    } catch (error) {
        return rejectWithValue(error.response?.data || "No se ha podido extraer el doctor");
    }
  }
)




export const todasAseguradoras = createAsyncThunk(
  "user/todasAseguradoras",
  async (credentials, { rejectWithValue }) => {
    try {
      const respuesta = await axios.get(`${BACKEND_URL}users/api/aseguradoras/`);
      
      return respuesta.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "No se han podido extraer especialidades");
    }
  }
);

export const todasAseguradorasList = createAsyncThunk(
  "user/todasAseguradorasList",
  async ({ page = 1, search = "" }, { rejectWithValue, getState }) => {
        try {
            const params = new URLSearchParams();
            const state = getState();
            const session = state.users.session;

            params.append("page", page);

            if (search) {
                params.append("search", search);
            }

            const respuesta = await axios.get(
                `${BACKEND_URL}users/api/aseguradorasList/?${params.toString()}`, {
                  headers: {
                    Authorization: `Bearer ${session.token}`
                  }
                }
            );

            return respuesta.data;

        } catch (error) {
            return rejectWithValue(
                error.response?.data || error.message
            );
        }
  }
);

export const getAseguradora = createAsyncThunk(
  "user/getAseguradora",
  async (aseguradoraId, { rejectWithValue, getState }) => {
    try{
      const state = getState();
      const session = state.users.session;
      console.log(aseguradoraId);
      const respuesta = await axios.get(`${BACKEND_URL}users/api/getAseguradora/${aseguradoraId}/`, {
          headers: {
            Authorization: `Bearer ${session.token}`
          }
      });
    console.log(respuesta);
    return respuesta.data;
    
    } catch (error) {
        return rejectWithValue(error.response?.data || "No se ha podido extraer el doctor");
    }
  }
)

export const postAseguradora = createAsyncThunk(
  "user/postAseguradora",
  async (aseguradora, { rejectWithValue, getState }) => {
    try{
      const state = getState();
      const session = state.users.session;
      console.log(aseguradora);
      const respuesta = await axios.post(`${BACKEND_URL}users/api/postAseguradora/`, aseguradora, {
          headers: {
            Authorization: `Bearer ${session.token}`
          }
      });
    console.log(respuesta);
    } catch (error) {
        return rejectWithValue(error.response?.data || "No se ha podido extraer el doctor");
    }
  }
)

export const putAseguradora = createAsyncThunk(
  "user/putAseguradora",
  async ({aseguradoraId, aseguradora}, { rejectWithValue, getState }) => {
    try{
      const state = getState();
      const session = state.users.session;
      console.log(aseguradora);
      const respuesta = await axios.put(`${BACKEND_URL}users/api/putAseguradora/${aseguradoraId}/`, aseguradora, {
          headers: {
            Authorization: `Bearer ${session.token}`
          }
      });
    console.log(respuesta);
    } catch (error) {
        return rejectWithValue(error.response?.data || "No se ha podido extraer el doctor");
    }
  }
)

export const deleteAseguradora = createAsyncThunk(
  "user/deleteAseguradora",
  async (aseguradoraId, { rejectWithValue, getState }) => {
    try{
      const state = getState();
      const session = state.users.session;
      console.log(aseguradoraId);
      const respuesta = await axios.delete(`${BACKEND_URL}users/api/deleteAseguradora/${aseguradoraId}/`, {
          headers: {
            Authorization: `Bearer ${session.token}`
          }
      });
    console.log(respuesta);
    } catch (error) {
        return rejectWithValue(error.response?.data || "No se ha podido extraer el doctor");
    }
  }
)





export const todosRecepcionistasList = createAsyncThunk(
  "user/todosRecepcionistasList",
  async ({ page = 1, search = "" }, { rejectWithValue, getState }) => {
        try {
            const params = new URLSearchParams();
            const state = getState();
            const session = state.users.session;

            params.append("page", page);

            if (search) {
                params.append("search", search);
            }

            const respuesta = await axios.get(
                `${BACKEND_URL}users/api/recepcionistasList/?${params.toString()}`, {
                  headers: {
                    Authorization: `Bearer ${session.token}`
                  }
                }
            );

            return respuesta.data;

        } catch (error) {
            return rejectWithValue(
                error.response?.data || error.message
            );
        }
  }
);

export const registrarseRecepcionista = createAsyncThunk(
  "user/registerDoctor",
  async (recepcionista, { rejectWithValue }) => {
    console.log(recepcionista);
    try {
      const respuesta = await axios.post(`${BACKEND_URL}users/api/registrarseRecepcionista/`, recepcionista);
    } catch (err) {
      console.log(err);
      return rejectWithValue(err.response?.data || "Registro fallido");
    }
  }
);

export const getRecepcionista = createAsyncThunk(
  "user/getRecepcionista",
  async (recepcionistaPk, { rejectWithValue, getState }) => {
    try {
      const state = getState();
      const session = state.users.session;
      const respuesta = await axios.get(`${BACKEND_URL}users/api/getRecepcionista/${recepcionistaPk}/`, {
        headers: {
          Authorization: `Bearer ${session.token}`
        }
      });

      return respuesta.data
    } catch (error) {
      return rejectWithValue(error.response?.data || "No se ha podido extraer el recepcionista");
    }
  }
);

export const putRecepcionista = createAsyncThunk(
  "user/putRecepcionista",
  async ({recepcionistaPk, recepcionista}, { rejectWithValue, getState }) => {
    try {
      const state = getState();
      const session = state.users.session;
      const respuesta = await axios.put(`${BACKEND_URL}users/api/putRecepcionista/${recepcionistaPk}/`, recepcionista, {
        headers: {
          Authorization: `Bearer ${session.token}`
        }
      });

      return respuesta.data
    } catch (error) {
      return rejectWithValue(error.response?.data || "No se ha podido extraer el recepcionista");
    }
  }
);

export const deleteRecepcionista = createAsyncThunk(
  "user/deleteRecepcionista",
  async (recepcionistaPk, { rejectWithValue, getState }) => {
    try {
      const state = getState();
      const session = state.users.session;
      const respuesta = await axios.delete(`${BACKEND_URL}users/api/deleteRecepcionista/${recepcionistaPk}/`, {
        headers: {
          Authorization: `Bearer ${session.token}`
        }
      });

      return respuesta.data
    } catch (error) {
      return rejectWithValue(error.response?.data || "No se ha podido extraer el recepcionista");
    }
  }
);

export const restaurarRecepcionista = createAsyncThunk(
  "user/restaurarRecepcionista",
  async (recepcionistaPk, { rejectWithValue, getState }) => {
    try {
      const state = getState();
      const session = state.users.session;
      const respuesta = await axios.patch(`${BACKEND_URL}users/api/restaurarRecepcionista/${recepcionistaPk}/`, {}, {
        headers: {
          Authorization: `Bearer ${session.token}`
        }
      });

      return respuesta.data
    } catch (error) {
      return rejectWithValue(error.response?.data || "No se ha podido extraer el recepcionista");
    }
  }
);

export const getPaciente = createAsyncThunk(
  "user/getPaciente",
  async (recepcionistaPk, { rejectWithValue, getState }) => {
    try {
      const state = getState();
      const session = state.users.session;
      const respuesta = await axios.get(`${BACKEND_URL}users/api/getPaciente/${recepcionistaPk}/`, {
        headers: {
          Authorization: `Bearer ${session.token}`
        }
      });
      console.log(respuesta);
      return respuesta.data
    } catch (error) {
      return rejectWithValue(error.response?.data || "No se ha podido extraer el recepcionista");
    }
  }
);

export const patchPaciente = createAsyncThunk(
  "user/patchPaciente",
  async ({pacientePk, parche}, { rejectWithValue, getState }) => {
    try {
      const state = getState();
      const session = state.users.session;
      const respuesta = await axios.put(`${BACKEND_URL}users/api/patchPaciente/${pacientePk}/`, parche, {
        headers: {
          Authorization: `Bearer ${session.token}`
        }
      });

      return respuesta.data
    } catch (error) {
      return rejectWithValue(error.response?.data || "No se ha podido extraer el doctor");
    }
  }
);

export const deletePaciente = createAsyncThunk(
  "user/deletePaciente",
  async (recepcionistaPk, { rejectWithValue, getState }) => {
    try {
      const state = getState();
      const session = state.users.session;
      const respuesta = await axios.delete(`${BACKEND_URL}users/api/deletePaciente/${recepcionistaPk}/`, {
        headers: {
          Authorization: `Bearer ${session.token}`
        }
      });

      return respuesta.data
    } catch (error) {
      return rejectWithValue(error.response?.data || "No se ha podido extraer el recepcionista");
    }
  }
);






export const invitarUsuario = createAsyncThunk(
  "user/invitarUsuario",
  async ({correo, rol}, { rejectWithValue, getState }) => {
    try{
      const state = getState();
      const session = state.users.session;
      
      const respuesta = await axios.post(`${BACKEND_URL}users/api/invitarUsuario/`, {correo, rol}, {
        headers: {
          Authorization: `Bearer ${session.token}`
        }
      });
      console.log(respuesta);
    

    } catch (error) {
        return rejectWithValue(error.response?.data || "No se ha podido restablecer la contraseña");
    }
  }
)

export const estadisticas = createAsyncThunk(
  "user/estadisticas",
  async (_,{ rejectWithValue, getState }) => {
    try {
      const state = getState();
      const session = state.users.session;
      const respuesta = await axios.get(`${BACKEND_URL}users/api/estadisticas/`, {
        headers: {
          Authorization: `Bearer ${session.token}`
        }
      });

      return respuesta.data
    } catch (error) {
      return rejectWithValue(error.response?.data || "No se ha podido extraer el doctor");
    }
  }
)

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    logout: (state) => {
      localStorage.removeItem("sesionActual");
      state.session = {};
      state.error = null;
      toast.success("Sesión cerrada con éxito");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registrarse.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registrarse.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(registrarse.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.session = action.payload;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { 
    logout 
} = userSlice.actions;
export default userSlice.reducer;