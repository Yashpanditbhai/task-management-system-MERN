import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../services/axios";
import type { Task } from "../../types/taskTypes";
import { showLoadingToast, showSuccessToast, showErrorToast } from "../../utils/toast";

type CreateTaskPayload = {
  title: string;
  description: string;
  status: "pending" | "completed";
};

export const createTask = createAsyncThunk<Task, CreateTaskPayload, { rejectValue: string }>(
  "tasks/create",
  async (payload, { rejectWithValue }) => {
    const toastId = showLoadingToast("Creating task...");

    try {
      const res = await api.post("/tasks", payload);
      showSuccessToast("Task created successfully ", toastId);
      return res.data;
    } catch {
      showErrorToast("Failed to create task ", toastId);
      return rejectWithValue("Failed to create task");
    }
  }
);

type CreateTaskState = {
  loading: boolean;
  error: string | null;
};

const initialState: CreateTaskState = {
  loading: false,
  error: null,
};

const createTaskSlice = createSlice({
  name: "createTask",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createTask.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createTask.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(createTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Something went wrong";
      });
  },
});

export const createTaskReducer = createTaskSlice.reducer;
