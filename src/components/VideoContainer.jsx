import React from 'react'
import { YOUTUBE_API_URL } from '../utils/constant';
import VideoCard from './VideoCard';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const VideoContainer = () => {
  const [videos, setVideos] = useState([]);
  useEffect(() => {
    fetchVideos();
  }, [])

  const fetchVideos = async () => {
    try {
      const data = await fetch(YOUTUBE_API_URL);
      const json = await data.json();
      console.log(json);
      setVideos(json.items);
    }
    catch (error) {
      console.error('Error fetching videos:', error);
    }
  }

  return (
    <div className="flex gap-2 p-2 flex-wrap">
      {videos.map((video) => (
        <Link to={"/watch?v=" + video.id}>
          <VideoCard key={video.id} info={video} />
        </Link>
      ))}
    </div>
  )
}

export default VideoContainer