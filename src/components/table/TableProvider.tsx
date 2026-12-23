"use client";

import { createContext, type ReactNode, useContext, useEffect, useState, useSyncExternalStore } from "react";
import { TableSession } from "@/lib/tableSession";

const SessionContext = createContext<TableSession | null>(null);

/** Shares one live table between the hand you play and the network that studies it. */
export function TableProvider({ children }: { children: ReactNode }) {
  const [session] = useState(() => new TableSession());
  useEffect(() => session.stop, [session]);
  return <SessionContext.Provider value={session}>{children}</SessionContext.Provider>;
}

export function useTable() {
  const session = useContext(SessionContext);
  if (!session) throw new Error("useTable needs a TableProvider above it.");
  const view = useSyncExternalStore(session.subscribe, session.getView, session.getView);
  return { session, view };
}
