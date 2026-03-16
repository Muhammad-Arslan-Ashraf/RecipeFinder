import { useQuery } from "@tanstack/react-query";
import { getRecipeById } from "../api/RecipeApi";
import { useNavigate, useParams } from "react-router-dom";

const Modal = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data, isPending, isError, error } = useQuery({
    queryKey: ["recipe", id],
    queryFn: () => getRecipeById(id),
  });
  console.log(data);

  //   getingredients
  const getIngredients = (data) => {
    return Array.from({ length: 20 }, (_, i) => ({
      name: data[`strIngredient${i + 1}`],
      measure: data[`strMeasure${i + 1}`] || "",
    })).filter(({ name }) => name && typeof name === "string" && name.trim());
  };

  if (isPending)
    return <div className="text-center text-white">Loading...</div>;
  if (isError)
    return (
      <div className="text-center text-red-500">Error: {error?.message}</div>
    );

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="glass rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="relative h-64">
          <img
            src={data.strMealThumb}
            alt="Recipe"
            className="w-full h-full object-cover rounded-t-2xl"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-t-2xl" />
          {/* Close Button */}
          <button
            onClick={() => navigate(-1)}
            className="absolute top-3 right-3 bg-black/50 text-white w-9 h-9 rounded-full flex items-center justify-center hover:bg-black/70 transition-all text-lg"
          >
            ✕
          </button>
          {/* Title on Image */}
          <div className="absolute bottom-4 left-4">
            <h2 className="font-fraunces text-2xl text-white font-medium">
              {data.strMeal}
            </h2>
            <div className="flex gap-2 mt-1">
              <span className="text-xs text-orange bg-orange/20 border border-orange/20 px-3 py-1 rounded-full">
                {data.strCategory}
              </span>
              <span className="text-xs text-white/60 border border-white/15 px-3 py-1 rounded-full">
                🌍 {data.strArea}
              </span>
            </div>
          </div>
        </div>
        <div className="p-6">
          <div className="h-px bg-white/5 mb-6" />
          {/* Ingredients */}
          <h3 className="font-fraunces text-lg text-white mb-4">Ingredients</h3>
          <div className="grid grid-cols-2 gap-2 mb-6">
            {getIngredients(data).map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-2 bg-white/3 border border-white/5 rounded-lg px-3 py-2"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-orange flex-shrink-0" />
                <span className="text-white/70 text-sm flex-1">
                  {item.name}
                </span>
                <span className="text-orange text-xs font-medium">
                  {item.measure}
                </span>
              </div>
            ))}
          </div>
          <div className="h-px bg-white/5 mb-6" />
          <h3 className="font-fraunces text-lg text-white mb-4">
            Instructions
          </h3>
          <p className="text-white/50 text-sm leading-relaxed">
            {data.strInstructions}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Modal;
