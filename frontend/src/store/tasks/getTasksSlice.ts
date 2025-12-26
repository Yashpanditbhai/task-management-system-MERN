import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../services/axios";
import type { Task } from "../../types/taskTypes";

export const getTasks = createAsyncThunk<Task[]>("tasks/get", async () => {
  const res = await api.get("/tasks");
  return res.data;
});

type State = {
  list: Task[];
  loading: boolean;
};

const initialState: State = {
  list: [],
  loading: false,
};

const getTasksSlice = createSlice({
  name: "getTasks",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getTasks.pending, (state) => {
        state.loading = true;
      })
      .addCase(getTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(getTasks.rejected, (state) => {
        state.loading = false;
      });
  },
});

export const getTasksReducer = getTasksSlice.reducer;
