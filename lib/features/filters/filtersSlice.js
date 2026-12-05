import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  selectedGenre: "all",
  minRating: 0,
};

const filtersSlice = createSlice({
  name: "filters",
  initialState,

  reducers: {
    setSelectedGenre: (state, action) => {
      state.selectedGenre = action.payload;
    },

    setMinRating: (state, action) => {
      state.minRating = action.payload;
    },

    resetFilters: (state) => {
      state.selectedGenre = "all";
      state.minRating = 0;
    },
  },
});

export const {
  setSelectedGenre,
  setMinRating,
  resetFilters,
} = filtersSlice.actions;

export default filtersSlice.reducer;
