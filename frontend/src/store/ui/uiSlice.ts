import { createSlice } from "@reduxjs/toolkit";

type UIState = {
  isTaskModalOpen: boolean;
  isHeaderDropdownOpen: boolean;
  editTask: any | null;
};

const initialState: UIState = {
  isTaskModalOpen: false,
  isHeaderDropdownOpen: false,
  editTask: null,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    openTaskModal: (state) => {
      state.isTaskModalOpen = true;
      state.editTask = null; // create mode
    },

    openEditTaskModal: (state, action: any) => {
      state.isTaskModalOpen = true;
      state.editTask = action.payload; // edit mode
    },

    closeTaskModal: (state) => {
      state.isTaskModalOpen = false;
      state.editTask = null;
    },

    openHeaderDropdown: (state) => {
      state.isHeaderDropdownOpen = true;
    },

    closeHeaderDropdown: (state) => {
      state.isHeaderDropdownOpen = false;
    },

    toggleHeaderDropdown: (state) => {
      state.isHeaderDropdownOpen = !state.isHeaderDropdownOpen;
    },
  },
});

export const {
  openTaskModal,
  openEditTaskModal,
  closeTaskModal,
  openHeaderDropdown,
  closeHeaderDropdown,
  toggleHeaderDropdown,
} = uiSlice.actions;

export const uiSliceReducer = uiSlice.reducer;
