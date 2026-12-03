import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { toast } from "react-toastify";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

const initialState = {
  
};

export const crearCalendario = createAsyncThunk(
  "appointment/crearCalendario",
  async (_, { rejectWithValue, getState }) => {
        try {
            const state = getState();
            const session = state.users.session;

            const respuesta = await axios.post(`${BACKEND_URL}appointments/api/crearCalendario/`, {}, {
                headers: {
                  Authorization: `Bearer ${session.token}`
                }
            });

            return respuesta.data;
        } catch (error) {
          return rejectWithValue(error.response?.data || error.message);
        }
    }
)

export const conseguirCalendario = createAsyncThunk(
  "appointment/conseguirCalendario",
  async (_,{ rejectWithValue, getState }) => {
        try {
            const state = getState();
            const session = state.users.session;

            const respuesta = await axios.get(`${BACKEND_URL}appointments/api/conseguirCalendario/`, {
                headers: {
                  Authorization: `Bearer ${session.token}`
                }
            });

            return respuesta.data;
        } catch (error) {
          return rejectWithValue(error.response?.data || error.message);
        }
    }
)




export const misCitas = createAsyncThunk(
  "appointment/misCitas",
  async ({ page = 1, estado = "", doctor = "" }, { rejectWithValue, getState }) => {
    try {
      const state = getState();
      const session = state.users.session;
      console.log(state)
      const params = new URLSearchParams();

      params.append("page", page);

      if (estado) {
        params.append("estado", estado);
      }

      if (doctor) {
        params.append("search", doctor);
      }

      const respuesta = await axios.get(`${BACKEND_URL}appointments/api/misCitas/?${params.toString()}`, {
        headers: {
          Authorization: `Bearer ${session.token}`
        }
      });

      return respuesta.data;

    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }

)

export const conseguirCita = createAsyncThunk(
  "appointment/cancelarCita",
  async (citaId, { rejectWithValue, getState }) => {
    try {
        const state = getState();
        const session = state.users.session;
        console.log(state);
        console.log(session);

        const respuesta = await axios.get(`${BACKEND_URL}appointments/api/conseguirCita/${citaId}/`, {
          headers: {
            Authorization: `Bearer ${session.token}`
          }
        });
        console.log(respuesta);

        return respuesta.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }

  }
)

export const cancelarCita = createAsyncThunk(
  "appointment/cancelarCita",
  async (citaId, { rejectWithValue, getState }) => {
    try {
        const state = getState();
        const session = state.users.session;
        console.log(state);
        console.log(session);

        const respuesta = await axios.patch(`${BACKEND_URL}appointments/api/cancelarCita/${citaId}/`, {"estado":"cancelada"}, {
          headers: {
            Authorization: `Bearer ${session.token}`
          }
        });
        console.log(respuesta);

        return respuesta.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }

  }
)

export const crearCita = createAsyncThunk(
  "appointment/crearCita",
  async (cita, { rejectWithValue, getState }) => {
        try {
            const state = getState();
            const session = state.users.session;

            const respuesta = await axios.post(`${BACKEND_URL}appointments/api/nuevaCita/`, cita, {
                headers: {
                  Authorization: `Bearer ${session.token}`
                }
            });

            return respuesta.data;
        } catch (error) {
          return rejectWithValue(error.response?.data || error.message);
        }
    }
)

export const misCitasDoctorHoy = createAsyncThunk(
  "appointment/misCitasHoyDoctor",
    async ({ page = 1, search = "" }, { rejectWithValue, getState }) => {
        try {
            const state = getState();
            const session = state.users.session;

            const params = new URLSearchParams();

            params.append("page", page);

            if (search) {
              params.append("search", search);
            }

            const respuesta = await axios.get(`${BACKEND_URL}appointments/api/misCitasDoctorHoy/?${params.toString()}`, {
                headers: {
                  Authorization: `Bearer ${session.token}`
                }
            });
            console.log(respuesta);
            return respuesta.data;
        } catch (error) {
          return rejectWithValue(error.response?.data || error.message);
        }
    }
)

export const todasCitasHoy = createAsyncThunk(
  "appointment/todasCitasHoy",
    async ({ page = 1, search = "" }, { rejectWithValue, getState }) => {
        try {
            const state = getState();
            const session = state.users.session;

            const params = new URLSearchParams();

            params.append("page", page);

            if (search) {
              params.append("search", search);
            }

            const respuesta = await axios.get(`${BACKEND_URL}appointments/api/todasCitasHoy/?${params.toString()}`, {
                headers: {
                  Authorization: `Bearer ${session.token}`
                }
            });
            console.log(respuesta);
            return respuesta.data;
        } catch (error) {
          return rejectWithValue(error.response?.data || error.message);
        }
    }
)

export const confirmarCita = createAsyncThunk(
  "appointment/confirmarCita",
  async (citaId, { rejectWithValue, getState }) => {
    try {
        const state = getState();
        const session = state.users.session;
        console.log(state);
        console.log(session);

        const respuesta = await axios.patch(`${BACKEND_URL}appointments/api/confirmarCita/${citaId}/`, {"estado":"confirmada"}, {
          headers: {
            Authorization: `Bearer ${session.token}`
          }
        });
        console.log(respuesta);

        return respuesta.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }

  }
)




export const misHorarios = createAsyncThunk(
  "appointment/horariosDisponibles",
    async (doctorId, { rejectWithValue, getState }) => {
        try {
            const state = getState();
            const session = state.users.session;

            const respuesta = await axios.get(`${BACKEND_URL}appointments/api/misHorarios/`, {
                headers: {
                  Authorization: `Bearer ${session.token}`
                }
            });

            return respuesta.data;
        } catch (error) {
          return rejectWithValue(error.response?.data || error.message);
        }
    }
)

export const horariosDisponibles = createAsyncThunk(
  "appointment/horariosDisponibles",
    async (doctorId, { rejectWithValue, getState }) => {
        try {
            const state = getState();
            const session = state.users.session;

            const respuesta = await axios.get(`${BACKEND_URL}appointments/api/horariosDisponibles/${doctorId}/`, {
                headers: {
                  Authorization: `Bearer ${session.token}`
                }
            });

            return respuesta.data;
        } catch (error) {
          return rejectWithValue(error.response?.data || error.message);
        }
    }
)

export const crearHorarios = createAsyncThunk(
  "appointment/crearHorario",
  async (horarios, { rejectWithValue, getState }) => {
        try {
            const state = getState();
            const session = state.users.session;

            const respuesta = await axios.put(`${BACKEND_URL}appointments/api/crearHorarios/`, horarios, {
                headers: {
                  Authorization: `Bearer ${session.token}`
                }
            });

            return respuesta.data;
        } catch (error) {
          return rejectWithValue(error.response?.data || error.message);
        }
    }
)

export const horasDisponibles = createAsyncThunk(
  "appointment/horasDisponibles",
    async ({doctorId, fecha}, { rejectWithValue, getState }) => {
        try {
            const state = getState();
            const session = state.users.session;

            const respuesta = await axios.get(`${BACKEND_URL}appointments/api/horaDisponible/${doctorId}/${fecha}/`, {
                headers: {
                  Authorization: `Bearer ${session.token}`
                }
            });

            return respuesta.data;
        } catch (error) {
          return rejectWithValue(error.response?.data || error.message);
        }
    }
)

export const appointmentSlice = createSlice({
  name: "appointment",
  initialState,
  reducers: {
    
  },
});

export default appointmentSlice.reducer;