import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../services/axios";
import { showLoadingToast, showSuccessToast, showErrorToast } from "../../utils/toast";

type User = {
  _id: string;
  name: string;
  email: string;
};

type AuthState = {
  token: string | null;
  user: User | null;
  loading: boolean;
};

const initialState: AuthState = {
  token: localStorage.getItem("token"),
  user: null,
  loading: false,
};

export const loginUser = createAsyncThunk<string, { email: string; password: string }, { rejectValue: string }>(
  "auth/login",
  async (payload, { rejectWithValue }) => {
    const toastId = showLoadingToast("Logging in...");

    try {
      const res = await api.post("/auth/login", payload);
      showSuccessToast("Welcome back 👋", toastId);
      return res.data.token;
    } catch {
      showErrorToast("Invalid email or password ❌", toastId);
      return rejectWithValue("Invalid credentials");
    }
  }
);

export const fetchLoggedInUser = createAsyncThunk<User, void, { rejectValue: string }>(
  "auth/me",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get("/auth/user-details");
      return res.data;
    } catch {
      return rejectWithValue("Failed to fetch user");
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.token = null;
      state.user = null;
      localStorage.removeItem("token");
      showSuccessToast("Logged out successfully 👋");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload;
        localStorage.setItem("token", action.payload);
      })
      .addCase(loginUser.rejected, (state) => {
        state.loading = false;
      })
      .addCase(fetchLoggedInUser.fulfilled, (state, action) => {
        state.user = action.payload;
      });
  },
});

export const { logout } = authSlice.actions;
export const authReducer = authSlice.reducer;
