import { useCallback, useState } from "react";
import { getAllRecipes } from "../api/RecipeApi";
import { useQuery } from "@tanstack/react-query";

export const useSearch = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");

  const { data: searchData = [] } = useQuery({
    queryKey: ["search", submittedQuery],
    queryFn: () => getAllRecipes(submittedQuery),
    enabled: !!submittedQuery, // only run query when there is a submitted query
  });
  const handleChange = useCallback((query) => {
    setSearchQuery(query);
    if (!query) {
      setSubmittedQuery("");
    }
  }, []);

  //!  handle search button click
  const handleSearchClick = useCallback(async () => {
    setSubmittedQuery(searchQuery);
  }, [searchQuery]);
  return {
    searchQuery,
    setSearchQuery,
    searchData,
    handleChange,
    handleSearchClick,
    submittedQuery,
  };
};
