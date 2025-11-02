import React from "react";
import useYTAPICall from "../../hooks/useYTAPICall";
import useAppStore from "../../hooks/useAppStore";

export default function PlaylistPreview({ playlistId }) {
  const { isUserAuthenticated } = useAppStore();

  const { response } = useYTAPICall({
    isUserAuthenticated,
    storageKey: `playlist-${playlistId}`,
    path: "/playlists",
    params: {
      part: "snippet",
      id: playlistId,
    },
  });

  const playlist = response?.items?.[0]?.snippet;
  if (!playlist) return null;

  return (
    <div className="bg-gray-800 hover:bg-gray-700 rounded-lg overflow-hidden w-64">
      <img
        src={playlist.thumbnails?.medium?.url}
        alt={playlist.title}
        className="w-full h-36 object-cover"
      />
      <div className="p-3">
        <h3 className="text-white text-sm font-semibold line-clamp-2">
          {playlist.title}
        </h3>
      </div>
    </div>
  );
}

