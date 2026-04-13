import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// API call
export const fetchRecipes = createAsyncThunk(
  "recipes/fetchRecipes",
  async function (searchText) {
    const response = await fetch(
      "https://www.themealdb.com/api/json/v1/1/search.php?s=" + searchText
    );
    const data = await response.json();
    return data.meals;
  }
);

const recipeSlice = createSlice({
  name: "recipes",
  initialState: {
    list: [],
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: function (builder) {
    builder
      .addCase(fetchRecipes.pending, function (state) {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRecipes.fulfilled, function (state, action) {
        state.loading = false;
        state.list = action.payload || [];
      })
      .addCase(fetchRecipes.rejected, function (state) {
        state.loading = false;
        state.error = "Failed to fetch recipes";
      });
  }
});

export default recipeSlice.reducer;