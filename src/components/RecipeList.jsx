import { useRecipeContext } from "../Context/RecipeContext";
import Card from "../UI/Card";

const RecipeList = () => {
  const { recipesData, deleteRecipe, filteredRecipes } = useRecipeContext();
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
          <Card
            key={recipeData.idMeal}
            dishName={recipeData.strMeal}
            Img={recipeData.strMealThumb}
            country={recipeData.strArea}
            Category={recipeData.strCategory}
            info={recipeData.strInstructions}
            onClickDelete={() => deleteRecipe(recipeData.idMeal)}
          />
        ))}
      </div>
    </>
  );
};

export default RecipeList;
