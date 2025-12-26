import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../services/axios";
import type { Task } from "../../types/taskTypes";
import {
  showLoadingToast,
  showSuccessToast,
  showErrorToast,
} from "../../utils/toast";

export const updateTask = createAsyncThunk<
  Task,
  { id: string; data: Partial<Task> },
  { rejectValue: string }
>("tasks/update", async ({ id, data }, { rejectWithValue }) => {
  const toastId = showLoadingToast("Updating task...");

  try {
    const res = await api.put(`/tasks/${id}`, data);
    showSuccessToast("Task updated successfully ", toastId);
    return res.data;
  } catch {
    showErrorToast("Failed to update task ", toastId);
    return rejectWithValue("Failed to update task");
  }
});

type UpdateTaskState = {
  loading: boolean;
  error: string | null;
};

const initialState: UpdateTaskState = {
  loading: false,
  error: null,
};

const updateTaskSlice = createSlice({
  name: "updateTask",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(updateTask.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateTask.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(updateTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Something went wrong";
      });
  },
});

export const updateTaskReducer = updateTaskSlice.reducer;
