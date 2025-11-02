import React, { useState } from "react";
import useAppStore from "../../hooks/useAppStore";
import useYTAPICall from "../../hooks/useYTAPICall";

export default function ChannelVideos({ playlistId }) {
  const { isUserAuthenticated } = useAppStore();
  const [filter, setFilter] = useState("all"); // all | shorts | videos

  const { error, loading, response } = useYTAPICall({
    isUserAuthenticated,
    storageKey: `channelUploads-${playlistId}`,
    path: "/playlistItems",
    params: {
      part: "snippet,contentDetails,status",
      playlistId,
      maxResults: 50,
    },
  });

  const allVideos = response?.items || [];

  // Function to convert ISO 8601 duration → seconds
  const durationToSeconds = (duration) => {
    const match = duration.match(/PT(\d+H)?(\d+M)?(\d+S)?/);
    const hours = parseInt(match[1]) || 0;
    const minutes = parseInt(match[2]) || 0;
    const seconds = parseInt(match[3]) || 0;
    return hours * 3600 + minutes * 60 + seconds;
  };

  // Filter logic
  const filteredVideos = allVideos.filter((item) => {
    const duration = item.contentDetails?.duration;
    if (!duration) return true;

    const seconds = durationToSeconds(duration);

    if (filter === "shorts") return seconds < 60;
    if (filter === "videos") return seconds >= 60;
    return true;
  });

  return (
    <div className="p-4">
      {/* Filter Buttons */}
      <div className="flex gap-3 mb-4">
        {["all", "shorts", "videos"].map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`px-3 py-1 rounded-full ${
              filter === type
                ? "bg-red-500 text-white"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>

      {/* Video List */}
      {loading && <div>Loading...</div>}
      {error && <div>Error: {error.message}</div>}
      {!loading && filteredVideos.length === 0 && <div>No videos found.</div>}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredVideos.map((video) => (
          <div key={video.id} className="rounded-lg overflow-hidden shadow">
            <img
              src={video.snippet?.thumbnails?.medium?.url}
              alt={video.snippet?.title}
              className="w-full"
            />
            <div className="p-2">
              <h3 className="text-sm font-semibold line-clamp-2">
                {video.snippet?.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
