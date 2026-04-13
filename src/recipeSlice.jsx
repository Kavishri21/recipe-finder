import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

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
    favorites: [],
    loading: false,
    error: null
  },
  reducers: {
    addToFavorites: function (state, action) {
      const recipe = action.payload;
      if (!state.favorites.find((fav) => fav.idMeal === recipe.idMeal)) {
        state.favorites.push(recipe);
      }
    },
    removeFromFavorites: function (state, action) {
      const recipeId = action.payload;
      state.favorites = state.favorites.filter((fav) => fav.idMeal !== recipeId);
    },
    clearRecipes: function (state) {
      state.list = [];
      state.error = null;
    }
  },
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

export const { addToFavorites, removeFromFavorites, clearRecipes } = recipeSlice.actions;

export default recipeSlice.reducer;