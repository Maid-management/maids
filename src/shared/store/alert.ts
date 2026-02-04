import { create } from "zustand";

type Alert = {
  message: string;
  type: "success" | "danger";
};

interface AlertState {
  alert: Alert | null;
  setAlert: (alert: Alert | null) => void;
}

const useAlertStore = create<AlertState>()((set) => ({
  alert: null,
  setAlert: (alert) => set({ alert }),
}));

export default useAlertStore;
