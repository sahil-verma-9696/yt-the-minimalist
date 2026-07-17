import React from "react";
import useAppStore from "../../hooks/useAppStore";
import VideoPreview from "../video-preview/VideoPreview";
import Text from "../text/Text";
import { VideoOff } from "lucide-react";

export default function SubscriberActivities() {
  const { subscriptions, subscriptionsLoading, subscriptionsError } =
    useAppStore();

  if (subscriptionsLoading) {
    return (
      <div>
        <Text>Loading...</Text>
      </div>
    );
  }

  if (subscriptionsError) {
    return (
      <div className="w-full h-full flex flex-col justify-center items-center ">
        <VideoOff className="text-violet-800" size={100} />
        <Text className="text-violet-800 font-bold text-3xl">
          {subscriptionsError?.msg || "Something went wrong"}
        </Text>
      </div>
    );
  }
  return (
    <div
      title="subscriber-video-preview-list"
      className="w-full p-6 gap-4  grid grid-cols-4"
    >
      <VideoPreview  />
    </div>
  );
}
