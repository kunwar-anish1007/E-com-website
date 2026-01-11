import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
const initialState = {
  isAuthenticated: false,
  user: null,
  loading: true,
};
const registerUser = createAsyncThunk('auth/register',
  async(formData)=>{
    const response = await axios.post('http://localhost:3000/api/auth/register', formData, {
      withCredentials: true,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache',
        'Expires': '0',
        'Pragma': 'no-cache'
      }
    });
    return response.data;
  }
)
const loginUser = createAsyncThunk('auth/login',
  async (formData) => {
    const response = await axios.post('http://localhost:3000/api/auth/login', formData, {
      withCredentials: true,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache',
        'Expires': '0',
        'Pragma': 'no-cache'
      }
      
    });
    const user = response.data.user;
    // console.log(user);
    
      sessionStorage.setItem("user", JSON.stringify(user));
      // return user;
      // console.log("Login response data:", response.data);
    return response.data;
  }
)

const logoutUser = createAsyncThunk('auth/logout',
  async () => {
    const response = await axios.post('http://localhost:3000/api/auth/logout', {}, {
      withCredentials: true,
    });
    return response.data;
  }
)

export const checkAuth = createAsyncThunk('auth/checkauth',
  async () => {
    const response = await axios.get('http://localhost:3000/api/auth/check-auth', {
      withCredentials: true,
    });

    return response.data;
  }
)



const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    logoutUser: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      sessionStorage.removeItem("jwtToken");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
      }).addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = false;
        state.user = null;
      }).addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.isAuthenticated = false;
        state.user = null;;
      }).addCase(loginUser.pending, (state) => {
        state.loading = true;
      }).addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = action.payload.success ? true : false;
        state.user = action.payload.success ? action.payload.user : null;
        console.log(action.payload)
      }).addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.isAuthenticated = false;
        state.user = null;;
      }).addCase(checkAuth.pending, (state) => {
        state.loading = true;
      }).addCase(checkAuth.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = action.payload.success ? true : false;
        state.user = action.payload.success ? action.payload.user : null;
      }).addCase(checkAuth.rejected, (state, action) => {
        state.loading = false;
        state.isAuthenticated = false;
        state.user = null;;
      }).addCase(logoutUser.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = false;
        state.user = null;;
      })
  }

})

export const { setUser } = authSlice.actions;
export default authSlice.reducer;
export { registerUser, loginUser, logoutUser };