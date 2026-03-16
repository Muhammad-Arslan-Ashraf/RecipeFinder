import { useRecipeContext } from "../Context/RecipeContext";
const Categories = () => {
  const { selectedCategory, handleCategory } = useRecipeContext();
  const categories = [
    "All",
    "Chicken",
    "Beef",
    "Seafood",
    "Vegetarian",
    "Dessert",
    "Pasta",
    "Breakfast",
  ];
  return (
    <>
      <div className="flex gap-2 justify-center flex-wrap px-8 pb-10">
        {categories.map((item, index) => (
          <button
            onClick={() => handleCategory(item)}
            key={index}
            className={`px-5 py-2 rounded-full text-sm font-medium cursor-pointer ${selectedCategory === item ? "bg-orange text-white" : "bg-white/5 border border-white/10 text-white/50 hover:bg-white/10"}`}
          >
            {item}
          </button>
        ))}
      </div>
    </>
  );
};

export default Categories;
