import { useContext } from "react";
import { HomePageStore } from "../context/home-page-store";

const useHomePageStore = () => {
  if (!HomePageStore) throw new Error("AppStore is not defined");
  return useContext(HomePageStore);
};

export default useHomePageStore;
