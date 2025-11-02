import React from "react";
import { HomePageStore } from "../context/home-page-store";

export default function HomePageProvider({ children }) {
  //   const [activities, setActivities] = React.useState([]);

  const contextValues = {};
  return (
    <HomePageStore.Provider value={contextValues}>
      {children}
    </HomePageStore.Provider>
  );
}
