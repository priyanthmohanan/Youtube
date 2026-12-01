import React from "react";
import { useDispatch } from "react-redux";
import { toggleNav, openNav } from "../utils/navSlice";
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { YOUTUBE_SEARCH_API } from "../utils/constant";
import { useSelector } from "react-redux";
import { cacheResults } from "../utils/searchSlice";
import { addSelectedSuggestionVideo, clearSelectedSuggestionVideo } from "../utils/videoSlice";
import { YOUTUBE_VIDEO_BY_ID_API_URL } from "../utils/constant";
import { YOUTUBE_SEARCH_API_URL } from "../utils/constant";

const Head = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const cacheSearchResults = useSelector((store) => store.search);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (cacheSearchResults[searchQuery]) {
        setSuggestions(cacheSearchResults[searchQuery]);
      } else {
        handleSearch();
      }
    }, 200);
    return () => {
      clearTimeout(timeoutId);
    };
  }, [searchQuery]);

  const handleEmptySearch = () => {
    if (searchQuery.trim() === "") {
      dispatch(clearSelectedSuggestionVideo());
    }
  };

  const handleSuggestion = async (suggestion) => {
    try {
      setSearchQuery(suggestion);
      setShowSuggestions(false);

      const res = await fetch(YOUTUBE_SEARCH_API_URL + suggestion);
      const jsonData = await res.json();
      const ids = jsonData.items.map((item) => item.id.videoId).join(",");
      console.log("Fetched video IDs for suggestion:", ids);

      const videosRes = await fetch(YOUTUBE_VIDEO_BY_ID_API_URL + ids);
      const videosJson = await videosRes.json();
      dispatch(addSelectedSuggestionVideo(videosJson.items));
      navigate("/");
      dispatch(openNav());
      console.log("Search results for suggestion:", videosJson);
    } catch (error) {
      console.error("Error fetching videos:", error);
    }
  };

  const handleSearch = async () => {
    const data = await fetch(YOUTUBE_SEARCH_API + searchQuery);
    const jsonData = await data.json();
    setSuggestions(jsonData[1]);
    dispatch(cacheResults({ [searchQuery]: jsonData[1] }));
  };

  return (
    <div className="grid grid-flow-col p-5 shadow-lg items-center fixed top-0 left-0 w-screen bg-white z-20">
      <div className="flex col-span-1 gap-2">
        <img
          className="h-8 cursor-pointer"
          onClick={() => dispatch(toggleNav())}
          alt="menu"
          src="https://www.svgrepo.com/show/506800/burger-menu.svg"
        />
        <Link to="/">
          <img
            onClick={() => {dispatch(openNav()),dispatch(clearSelectedSuggestionVideo())}}
            className="h-8"
            alt="youtube-logo"
            src="https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/YouTube_full-color_icon_%282017%29.svg/960px-YouTube_full-color_icon_%282017%29.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail"
          />
        </Link>
        <h1 className="text-xl font-bold">YouTube</h1>
      </div>
      <div className="col-span-10 flex justify-center relative">
        <input
          onBlur={() => setShowSuggestions(false)}
          onFocus={() => setShowSuggestions(true)}
          className="w-1/2 border border-gray-400 p-2 rounded-l-full outline-none"
          type="text"
          value={searchQuery}
          onChange={(e) => {
            const value = e.target.value;
            setSearchQuery(value);
            if (value.trim() === "") handleEmptySearch();
          }}
          placeholder="Search"
        />
        <button className="p-2 border border-gray-400 rounded-r-full">🔍</button>
        {showSuggestions && suggestions.length > 0 && (
          <div className="w-1/2 absolute overflow-y-auto h-48 sidebar-scroll top-1 left -0 mx-auto bg-white border border-gray-400 rounded-xl mt-10">
            <ul>
              {suggestions.map((suggestion) => (
                <li
                  key={suggestion}
                  className="hover:bg-gray-200 rounded-lg p-2"
                  onMouseDown={() => handleSuggestion(suggestion)}
                >
                  🔍 {suggestion}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className="col-span-1">
        <img
          className="h-8"
          alt="user"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIlA6bJtRIjslWV6Sh-l2BHcvtVEbDbV236R-_ONObVg&s=10"
        />
      </div>
    </div>
  );
};

export default Head;
