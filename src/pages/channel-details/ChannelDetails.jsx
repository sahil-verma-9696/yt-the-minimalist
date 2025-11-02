import React from "react";
import { useParams } from "react-router";
import useAppStore from "../../hooks/useAppStore";
import useYTAPICall from "../../hooks/useYTAPICall";
import LikedVideos from "../../components/liked-videos/LikedVideos";
import ChannelSections from "./ChannelSections";
import Playlists from "./Playlists";
import ChannelVideos from "./ChannelVideos";
export default function ChannelDetailsPage() {
  const [activeTab, setActiveTab] = React.useState("Home");
  const { channelId } = useParams();

  const { isUserAuthenticated } = useAppStore();

  const { error, loading, response } = useYTAPICall({
    isUserAuthenticated,
    storageKey: `channel-${channelId}`,
    path: "/channels",
    params: {
      part: "snippet,contentDetails,statistics,brandingSettings",
      ...(channelId === "me" ? { mine: true } : { id: channelId }),
    },
  });
  const { items } = response || {};

  const { snippet, contentDetails, statistics, brandingSettings } =
    items?.[0] || {};

  const { title, description, customUrl, publishedAt, thumbnails } =
    snippet || {};
  const { likes, uploads } = contentDetails?.relatedPlaylists || {};
  const { viewCount, subscriberCount, videoCount } = statistics || {};
  const { bannerExternalUrl } = brandingSettings?.image || {};

  const tabs = ["Home", "Videos", "Shorts", "Courses", "Playlists", "Posts"];

  return (
    <div className="w-full">
      {/* Channel Header */}
      <div className=" mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <img
          className="w-[90%] mb-6 h-40 rounded-2xl object-cover"
          src={bannerExternalUrl}
          alt=""
        />

        <div className="flex items-start gap-6 mb-6">
          {/* Channel Avatar */}
          <img
            className="w-40 h-40 rounded-full shadow-md"
            src={thumbnails?.high?.url}
            alt=""
          />

          {/* Channel Info */}
          <div className="flex-1">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">{title}</h1>
            <div className="text-sm text-gray-600 space-y-1 mb-4">
              <div>
                <span className="font-medium">{customUrl}</span> ·{" "}
                {subscriberCount} subscribers · {videoCount} videos
              </div>
              <div>
                {viewCount} views
                <button className="text-gray-900 font-medium"> ...more</button>
              </div>
            </div>
          </div>
        </div>
        {/* Navigation Tabs */}
        <div className="border-b border-gray-200 relative">
          <div className="flex items-center gap-8">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 px-1 font-medium transition-colors relative ${
                  activeTab === tab
                    ? "text-gray-900"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900"></div>
                )}
              </button>
            ))}
            <button className="ml-auto p-2 hover:bg-gray-100 rounded-full">
              {/* <Search className="w-5 h-5 text-gray-600" /> */}
            </button>
          </div>
        </div>
      </div>

      {activeTab === "Home" && <ChannelSections />}
      {activeTab === "Playlists" && <Playlists />}
      {activeTab === "Videos" && <ChannelVideos playlistId={uploads} />}

      {channelId === "me" && <LikedVideos />}
    </div>
  );
}
