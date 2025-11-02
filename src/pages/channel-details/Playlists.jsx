import React from "react";
import { useParams } from "react-router";
import useAppStore from "../../hooks/useAppStore";
import useYTAPICall from "../../hooks/useYTAPICall";

export default function Playlists() {
  const { channelId } = useParams();
  const { isUserAuthenticated } = useAppStore();

  const { error, loading, response } = useYTAPICall({
    isUserAuthenticated,
    storageKey: `channelPlaylists-${channelId}`,
    path: "/playlists",
    params: {
      part: "snippet,contentDetails,status,player",
      ...(channelId === "me" ? { mine: true } : { channelId }),
      maxResults: 25,
    },
  });

  const playlists = response?.items || [];

  if (loading)
    return (
      <div className="text-center py-10 text-gray-500">
        Loading playlists...
      </div>
    );
  if (error)
    return (
      <div className="text-center py-10 text-red-500">
        Error: {error.message}
      </div>
    );
  if (!playlists.length)
    return (
      <div className="text-center py-10 text-gray-500">No playlists found.</div>
    );

  return (
    <div className="bg-gray-50 px-6 py-10">

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {playlists.map((playlist) => {
          const { id, snippet, contentDetails } = playlist;
          const thumbnail =
            snippet?.thumbnails?.maxres?.url ||
            snippet?.thumbnails?.high?.url ||
            snippet?.thumbnails?.medium?.url;

          return (
            <div
              key={id}
              className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-200 overflow-hidden border border-gray-100"
            >
              <div className="relative">
                <img
                  src={thumbnail}
                  alt={snippet?.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded-md">
                  {contentDetails?.itemCount || 0} videos
                </div>
              </div>

              <div className="p-4">
                <h2 className="text-lg font-semibold text-gray-800 truncate">
                  {snippet?.title}
                </h2>
                <p className="text-sm text-gray-500 mt-1 truncate">
                  {snippet?.description || "No description available"}
                </p>
                <p className="text-xs text-gray-400 mt-3">
                  Published:{" "}
                  {new Date(snippet?.publishedAt).toLocaleDateString()}
                </p>

                <a
                  href={`https://www.youtube.com/playlist?list=${id}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block mt-4 w-full text-center bg-blue-500 text-white font-medium py-2 rounded-xl hover:bg-blue-600 transition-colors"
                >
                  View on YouTube
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
