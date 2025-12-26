import { configureStore } from "@reduxjs/toolkit";
import { authReducer } from "./auth/loginSlice";
import { getTasksReducer } from "./tasks/getTasksSlice";
import { createTaskReducer } from "./tasks/createTaskSlice";
import { updateTaskReducer } from "./tasks/updateTaskSlice";
import { deleteTaskReducer } from "./tasks/deleteTaskSlice";
import { uiSliceReducer } from "./ui/uiSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    ui: uiSliceReducer,
    // tasks: taskReducer,
    getTasks: getTasksReducer,
    createTask: createTaskReducer,
    updateTask: updateTaskReducer,
    deleteTask: deleteTaskReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
