import { createContext, useCallback, useContext, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";

type DonationContextValue = { openDonation: () => void };
const DonationContext = createContext<DonationContextValue | null>(null);

export function useDonation() {
  const ctx = useContext(DonationContext);
  if (!ctx) throw new Error("useDonation deve ser usado dentro de <DonationProvider>");
  return ctx;
}

export function DonationProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const openDonation = useCallback(() => {
    void navigate({ to: "/doar" });
  }, [navigate]);

  return (
    <DonationContext.Provider value={{ openDonation }}>
      {children}
    </DonationContext.Provider>
  );
}
