import { NavLink } from "react-router-dom";
import { useRecipeContext } from "../Context/RecipeContext";
import Card from "../UI/Card";

const RecipeList = () => {
  const { deleteRecipe, filteredRecipes, isLoading, isError, error } =
    useRecipeContext();

  if (isLoading)
    return <div className="text-center text-white">Loading...</div>;
  if (isError)
    return (
      <div className="text-center text-red-500">Error: {error?.message}</div>
    );
  return (
    <>
      {/* header */}
      <div className="flex justify-between items-center px-8 mb-6">
        <h2 className="font-display text-xl font-medium text-white">
          Popular Recipes
        </h2>
        <span className="text-sm text-orange cursor-pointer">View all →</span>
      </div>
      {/* grid */}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 px-8 pb-8">
        {filteredRecipes.map((recipeData) => (
          <NavLink key={recipeData.idMeal} to={`/recipe/${recipeData.idMeal}`}>
            <Card
              key={recipeData.idMeal}
              dishName={recipeData.strMeal}
              Img={recipeData.strMealThumb}
              country={recipeData.strArea}
              Category={recipeData.strCategory}
              info={recipeData.strInstructions}
              onClickDelete={(e) => {
                e.stopPropagation();
                e.preventDefault();
                deleteRecipe(recipeData.idMeal);
              }}
            />
          </NavLink>
        ))}
      </div>
    </>
  );
};

export default RecipeList;
