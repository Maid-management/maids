import { create } from "zustand";
import type { ApiSchemas } from "../api/schema";
import { persist } from "zustand/middleware";

interface UserSessionState {
  user: ApiSchemas["User"] | null;
  setUser: (user: ApiSchemas["User"] | null) => void;
}

const useUserSessionStore = create<UserSessionState>()(
  persist(
    (set) => ({
      user: null,
      setUser: (user) => set({ user }),
    }),
    {
      name: "user-session",
    },
  ),
);

export default useUserSessionStore;
