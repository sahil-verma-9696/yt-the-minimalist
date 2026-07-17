import React from "react";
import { useStyle } from "../style";
import useAppStore from "../../../hooks/useAppStore";
import Text from "../../text/Text";
import { Link } from "react-router";
import { UserX, VideoOff } from "lucide-react";

export default function Subscriptions() {
  const styles = useStyle();
  const { classes } = styles;
  const { subscriptions, subscriptionsLoading, subscriptionsError } =
    useAppStore();

  if (subscriptionsLoading) {
    return (
      <div className={classes.subscriptionList}>
        <Text as="h2" className={classes.subscriptionListHeading}>
          Subscriptions
        </Text>
        <Text>Loading...</Text>
      </div>
    );
  }

  if (subscriptionsError) {
    return (
      <div className={classes.subscriptionList}>
        <Text as="h2" className={classes.subscriptionListHeading}>
          Subscriptions
        </Text>
        <div className="w-full h-full flex flex-col justify-center items-center">
          <UserX className="text-violet-800" size={40} />
          <Text className="text-violet-600 font-semibold text-sm w-30 text-center">
            {subscriptionsError?.msg || "Something went wrong"}
          </Text>
        </div>
      </div>
    );
  }
  return (
    <div className={classes.subscriptionList}>
      <Text as="h2" className={classes.subscriptionListHeading}>
        Subscriptions
      </Text>
      {subscriptions?.items?.map((item) => {
        const { snippet } = item;
        return (
          <Link to={`channels/${snippet.resourceId.channelId}`}>
            <div className={classes.subscriptionListItem} key={item.id}>
              <img
                className="w-12 h-12 rounded-full"
                src={snippet.thumbnails.default.url}
                alt={snippet.title}
              />
              <Text>{snippet.title}</Text>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
