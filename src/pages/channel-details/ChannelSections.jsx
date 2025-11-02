import React from "react";
import useYTAPICall from "../../hooks/useYTAPICall";
import useAppStore from "../../hooks/useAppStore";
import { useParams } from "react-router";
import PlaylistPreview from "./PlaylistPreview";

export default function ChannelSections() {
  const { channelId } = useParams();
  const { isUserAuthenticated } = useAppStore();
  const { error, loading, response } = useYTAPICall({
    isUserAuthenticated,
    storageKey: `channelSections-${channelId}`,
    path: "/channelSections",
    params: {
      part: "snippet,contentDetails",
      ...(channelId === "me" ? { mine: true } : { channelId: channelId }),

    },
  });

  const { items = [] } = response || {};

  if (loading) return <p className="text-gray-400">Loading sections...</p>;
  if (error) return <p className="text-red-500">Error: {error.message}</p>;
  if (!items.length) return <p className="text-gray-400">No sections found.</p>;

  return (
    <div className="flex flex-col gap-8 mt-6">
      {items.map((section) => {
        const { snippet, contentDetails } = section;
        const type = snippet?.type;

        // readable title mapping
        const sectionTitleMap = {
          recentuploads: "Recent Uploads",
          popularuploads: "Popular Uploads",
          singleplaylist: "Playlist",
          allplaylists: "All Playlists",
        };
        const title = sectionTitleMap[type] || "Other Section";

        return (
          <div key={section.id} className="border-b border-gray-700 pb-4">
            <h2 className="text-lg font-semibold mb-3">{title}</h2>

            {/* Display type-based content */}
            {type === "singleplaylist" && contentDetails?.playlists?.length ? (
              <PlaylistPreview playlistId={contentDetails.playlists[0]} />
            ) : (
              <p className="text-gray-400 text-sm capitalize">
                {type.replace(/([A-Z])/g, " $1").toLowerCase()}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
