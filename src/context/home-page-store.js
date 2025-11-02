import { createContext } from "react";

// default value
const defaultValue = {
  activities: [],
  activitiesError: null,
  activitiesLoading: false,
};

// creating context
export const HomePageStore = createContext(defaultValue);
