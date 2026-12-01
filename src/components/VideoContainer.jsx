import React from "react";
import { YOUTUBE_API_URL } from "../utils/constant";
import VideoCard from "./VideoCard";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const VideoContainer = () => {
  const searchSuggestedVideos = useSelector((store) => store.video.selectedSuggestionVideo);
  console.log("Search suggested videos from store:", searchSuggestedVideos);
  const [videos, setVideos] = useState([]);
  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    try {
      const data = await fetch(YOUTUBE_API_URL);
      const json = await data.json();
      setVideos(json.items);
    } catch (error) {
      console.error("Error fetching videos:", error);
    }
  };

  const displayedVideos = searchSuggestedVideos ?? videos;

  return (
    <div className="flex gap-2 p-2 flex-wrap">
      {displayedVideos.map((video) => (
        <Link
          key={video.id}
          to={"/watch?v=" + video.id}
        >
          <VideoCard info={video} />
        </Link>
      ))}
    </div>
  );
};

export default VideoContainer;
