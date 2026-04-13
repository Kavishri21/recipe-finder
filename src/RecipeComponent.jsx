import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRecipes } from "./recipeSlice";

function RecipeComponent() {
  const [search, setSearch] = useState("");

  const dispatch = useDispatch();

  const recipes = useSelector(function (state) {
    return state.recipes.list;
  });

  const loading = useSelector(function (state) {
    return state.recipes.loading;
  });

  const error = useSelector(function (state) {
    return state.recipes.error;
  });

  function handleSearch() {
    if (search.trim() === "") return;
    dispatch(fetchRecipes(search));
  }

  return (
    <div>
      <h2>Recipe Finder</h2>

      <input
        type="text"
        placeholder="Enter ingredient"
        value={search}
        onChange={function (e) {
          setSearch(e.target.value);
        }}
      />

      <button onClick={handleSearch}>Search</button>

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && recipes.length === 0 && (
        <p>TRY A NEW RECIPIE</p>)}

      <ul>
        {recipes.map(function (item) {
          return <li key={item.idMeal}>{item.strMeal}</li>;
        })}
      </ul>
    </div>
  );
}

export default RecipeComponent;