import React from "react";
import storageKeys from "../constants/localstorage-keys";

export default function useGoogleUserProfile({isUserAuthenticated}) {
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);
  const [profile, setProfile] = React.useState(null);

  React.useEffect(() => {
    const accessToken = localStorage.getItem(storageKeys.ACCESS_TOKEN);

    if (!accessToken) {
      setError({ msg: "User not authenticated" });
      setLoading(false);
      return;
    }

    setLoading(true);

    // Load gapi client
    window.gapi.load("client", {
      callback: async () => {
        try {
          // Request user info from Google OAuth API
          const response = await window.gapi.client.request({
            path: "https://www.googleapis.com/oauth2/v2/userinfo",
            params: {
              access_token: accessToken,
            },
          });

          const result = response.result;
          if (result) {
            setProfile(result);
            localStorage.setItem(
              storageKeys.GOOGLE_USER_PROFILE,
              JSON.stringify(result)
            );
          }
          setLoading(false);
          setError(null);
        } catch (err) {
          console.error("Error fetching user profile:", err);
          setError(err);
          setLoading(false);
        }
      },
      onerror: (error) => {
        console.error("GAPI load error:", error);
        setError(error);
        setLoading(false);
      },
      timeout: 5000,
      ontimeout: () => {
        setError({ msg: "Request timed out." });
        setLoading(false);
      },
    });
  }, [isUserAuthenticated]);

  return { loading, error, profile };
}
