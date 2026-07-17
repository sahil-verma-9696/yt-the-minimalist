import SubscriberActivities from "../../components/subscriber-activities/SubscriberActivities";
import { useStyle } from "./styles";

function HomePage() {
  const styles = useStyle();
  const { classes } = styles;

  return (
    <div title="home-page" className={classes.homePage}>
      <SubscriberActivities />
    </div>
  );
}

export default HomePage;
