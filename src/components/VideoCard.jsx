const VideoCard = ({ info }) => {
  console.log("VideoCard info:", info);
  const { snippet, statistics } = info;
  const { channelTitle, title, thumbnails } = snippet;
  return (
    <div className="p-2 m-2 w-80 shadow-lg rounded-lg ">
      <img
        src={thumbnails.medium.url}
        alt={title}
      />
      <h3>{title}</h3>
      <p>{channelTitle}</p>
      <p>{statistics.viewCount}</p>
    </div>
  );
};

export default VideoCard;
