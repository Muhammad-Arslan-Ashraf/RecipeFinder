const Pagination = () => {
  return (
    <>
      <div className="flex justify-center items-center gap-3 mt-6 flex-wrap">
        {/* Previous Button */}
        <button className="px-4 h-9 rounded-lg border border-white/10 bg-white/3 text-white/25 text-sm hover:bg-white/10 hover:text-white hover:border-white/30 transition-colors duration-300">
          Previous
        </button>
        {/* Page Numbers */}
        {Array.from({ length: 5 }, (_, index) => index + 1).map((page, i) => (
          <button
            key={i}
            className="w-9 h-9 rounded-lg bg-orange border border-orange text-white text-sm font-medium"
          >
            {page}
          </button>
        ))}
        {/* next button */}
        <button className="px-4 h-9 rounded-lg border border-white/10 bg-white/3 text-white/25 text-sm hover:bg-white/10 hover:text-white hover:border-white/30 transition-colors duration-300">
          Next
        </button>
      </div>
    </>
  );
};

export default Pagination;
