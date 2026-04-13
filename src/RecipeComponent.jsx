import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRecipes, addToFavorites, removeFromFavorites, clearRecipes } from "./recipeSlice";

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

  const favorites = useSelector(function (state) {
    return state.recipes.favorites;
  });

  function handleSearch() {
    if (search.trim() === "") return;
    dispatch(fetchRecipes(search));
  }

  function handleClear() {
    setSearch("");
    dispatch(clearRecipes());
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
      <button onClick={handleClear} style={{ marginLeft: "10px" }}>Clear Results</button>

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && recipes.length === 0 && (
        <p>TRY A NEW RECIPIE</p>)}

      <h3>Search Results</h3>
      <ul>
        {recipes.map(function (item) {
          const isFavorite = favorites.find(fav => fav.idMeal === item.idMeal);

          function handleFavoriteClick() {
            if (isFavorite) {
              dispatch(removeFromFavorites(item.idMeal));
            } else {
              dispatch(addToFavorites(item));
            }
          }

          let buttonText = "Add to Favorites";
          if (isFavorite) {
            buttonText = "Remove from Favorites";
          }

          return (
            <li key={item.idMeal} style={{ marginBottom: "10px" }}>
              {item.strMeal}
              <button 
                style={{ marginLeft: "10px" }}
                onClick={handleFavoriteClick}
              >
                {buttonText}
              </button>
            </li>
          );
        })}
      </ul>

      {favorites.length > 0 && (
        <div>
          <h3>My Favorites</h3>
          <ul>
            {favorites.map((fav) => (
              <li key={fav.idMeal} style={{ marginBottom: "10px" }}>
                {fav.strMeal}
                <button 
                  style={{ marginLeft: "10px" }}
                  onClick={() => dispatch(removeFromFavorites(fav.idMeal))}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default RecipeComponent;