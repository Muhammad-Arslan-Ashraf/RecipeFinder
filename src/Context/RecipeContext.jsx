import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { getAllRecipes } from "../api/RecipeApi";
import { useSearch } from "../Hooks/useSearch";
import { useQuery, useQueryClient } from "@tanstack/react-query";

const RecipeContext = createContext();

export const RecipeProvider = ({ children }) => {
  // const [recipesData, setRecipesData] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const {
    searchQuery,
    setSearchQuery,
    searchData,
    handleChange,
    handleSearchClick,
    submittedQuery,
  } = useSearch();
  //  category change handler
  const handleCategory = (category) => {
    setSelectedCategory(category);
  };

  const {
    data: recipesData = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["recipes", selectedCategory],
    queryFn: () =>
      getAllRecipes(selectedCategory === "All" ? "" : selectedCategory),
  });
  //filter recipes by category
  const filteredRecipes = useMemo(() => {
    if (submittedQuery) {
      return searchData;
    }
    return selectedCategory === "All"
      ? recipesData
      : recipesData.filter((recipe) => recipe.strCategory === selectedCategory);
  }, [recipesData, selectedCategory, searchData, searchQuery]);

  //!   get query client instance for cache manipulation
  const queryClient = useQueryClient();
  // DELETE recipe by id
  const deleteRecipe = useCallback(
    (id) => {
      // Optimistically update the cache by removing the deleted recipe
      queryClient.setQueryData(
        ["recipes", selectedCategory],
        (oldData = []) => {
          return oldData.filter((recipe) => recipe.idMeal !== id);
        },
      );
    },
    [queryClient, selectedCategory],
  );

  //  context value
  const contextValue = useMemo(
    () => ({
      recipesData,
      deleteRecipe,
      selectedCategory,
      handleCategory,
      filteredRecipes,
      searchQuery,
      setSearchQuery,
      handleChange,
      handleSearchClick,
      isLoading,
      isError,
      error,
    }),
    [
      recipesData,
      deleteRecipe,
      selectedCategory,
      handleCategory,
      filteredRecipes,
      searchQuery,
      setSearchQuery,
      handleChange,
      handleSearchClick,
      isLoading,
      isError,
      error,
    ],
  );

  return (
    <RecipeContext.Provider value={contextValue}>
      {children}
    </RecipeContext.Provider>
  );
};
export const useRecipeContext = () => {
  return useContext(RecipeContext);
};
