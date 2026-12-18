import type { ReactNode } from "react";
import { LocalProgressProvider } from "@/components/webapp/LocalProgressProvider";
import { Workspace } from "@/components/webapp/Workspace";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <LocalProgressProvider>
      <Workspace>{children}</Workspace>
    </LocalProgressProvider>
  );
}
