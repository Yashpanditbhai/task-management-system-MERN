import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../services/axios";
import { showLoadingToast, showSuccessToast, showErrorToast } from "../../utils/toast";

export const deleteTask = createAsyncThunk<string, string, { rejectValue: string }>(
  "tasks/delete",
  async (id, { rejectWithValue }) => {
    const toastId = showLoadingToast("Deleting task...");

    try {
      await api.delete(`/tasks/${id}`);
      showSuccessToast("Task deleted successfully ", toastId);
      return id;
    } catch {
      showErrorToast("Failed to delete task ", toastId);
      return rejectWithValue("Failed to delete task");
    }
  }
);

type DeleteTaskState = {
  loading: boolean;
  error: string | null;
};

const initialState: DeleteTaskState = {
  loading: false,
  error: null,
};

const deleteTaskSlice = createSlice({
  name: "deleteTask",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(deleteTask.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteTask.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(deleteTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Something went wrong";
      });
  },
});

export const deleteTaskReducer = deleteTaskSlice.reducer;
