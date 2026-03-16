import axios from "axios";

const API_URL = "https://www.themealdb.com/api/json/v1/1";

const api = axios.create({
  baseURL: API_URL,
});

// getting all recipes
export const getAllRecipes = async (query = "") => {
  try {
    return await api.get(`/search.php?s=${query}`);
  } catch (error) {
    console.log(error);
  }
};
