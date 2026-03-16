import axios from "axios";

const API_URL = "https://www.themealdb.com/api/json/v1/1";

const api = axios.create({
  baseURL: API_URL,
});

// getting all recipes
export const getAllRecipes = async (query = "") => {
  const res = await api.get(`/search.php?s=${query}`);
  return res.data.meals || [];
};

// getting recipe by id
export const getRecipeById = async (id) => {
  const res = await api.get(`/lookup.php?i=${id}`);
  return res.data.meals?.[0];
};
