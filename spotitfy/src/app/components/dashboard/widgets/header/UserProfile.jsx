"use client";

import { User } from "lucide-react";
import { useState, useEffect } from "react";
import { getAccessToken } from "@/lib/auth";

function UserProfile() {
  const [userprof, setUserProf] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = getAccessToken();
        const userResponse = await fetch("https://api.spotify.com/v1/me", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (userResponse.ok) {
          const userData = await userResponse.json();
          setUserProf(userData);
        }
      } catch (error) {
        console.error("Error fetching user:", error);
      }
    };

    fetchUser();
  }, []);

  return (
    <div className="flex items-center gap-3">
      <div className="text-right hidden sm:block">
        <p className="text-sm font-semibold">
          {userprof?.display_name || "Tienes que iniciar sesión"}
        </p>
        <p className="text-xs text-zinc-400">
          {userprof?.product === "premium" ? "Plan Premium" : "Plan Free"}
        </p>
      </div>
      <div className="w-10 h-10 bg-zinc-700 rounded-full flex items-center justify-center border-2 border-zinc-600 overflow-hidden">
        {userprof?.images?.[0]?.url ? (
          <img
            src={userprof.images[0].url}
            alt={userprof.display_name}
            className="w-full h-full object-cover"
          />
        ) : (
          <User size={20} />
        )}
      </div>
    </div>
  );
}

export default UserProfile;
