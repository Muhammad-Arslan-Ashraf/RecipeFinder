const Card = ({ country, Category, info, Img, dishName, onClickDelete }) => {
  return (
    <>
      <div className="glass rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 cursor-pointer">
        {/* Image Section */}
        <div className="h-44 relative overflow-hidden">
          <img src={Img} alt={info} className="w-full h-full object-cover" />
          <span className="absolute bottom-2 right-3 text-xl bg-black/40 px-2 py-0.5 rounded-full backdrop-blur-sm">
            {country}
          </span>
        </div>
        {/* Card Body */}
        <div className="p-4">
          <span className="text-xs text-orange bg-orange/10 border border-orange/15 px-3 py-1 rounded-full">
            {Category}
          </span>
          <div className=" flex justify-center items-center font-fraunces text-[20px] text-orange! font-medium text-white mt-2 mb-3 leading-snug line-clamp-2">
            {dishName}
          </div>
          <div className="font-fraunces text-sm font-medium text-white mt-2 mb-3 leading-snug line-clamp-2">
            {info}
          </div>
          {/* Footer */}
          <div className="flex justify-between items-center">
            <span className="text-xs text-white/35">{country}</span>
            <button
              type="button"
              onClick={(e) => {
                onClickDelete(e);
              }}
              className="text-xs text-red-400/60 border border-red-400/20 px-3 py-1 rounded-md hover:bg-red-400/10 hover:text-red-400 hover:border-red-400/40 transition-all cursor-pointer"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Card;
