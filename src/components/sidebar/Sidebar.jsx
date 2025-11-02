import { ChartArea, Home, TrendingUp } from "lucide-react";
import Text from "../text/Text";
import Button from "../button/Button";
import Avatar from "../avatar/Avatar";
import { useStyle } from "./style";
import Subscriptions from "./sub-components/Subscriptions";
import { Link } from "react-router";

function Sidebar() {
  const styles = useStyle();
  const { classes } = styles;

  return (
    <div className={classes.sidebar}>
      <div className={classes.pageLinks}>
        <div className={classes.pageLink}>
          <Home />
          <Link to={"/"}>Home</Link>
        </div>
        <div className={classes.pageLink}>
          <ChartArea />
          <Link to={"/channels/me"}>My Channel</Link>
        </div>
        <div className={classes.pageLink}>
          <TrendingUp />
          <Link to={"/popular"}>Popular</Link>
        </div>
      </div>
      <Subscriptions />
    </div>
  );
}

export default Sidebar;
