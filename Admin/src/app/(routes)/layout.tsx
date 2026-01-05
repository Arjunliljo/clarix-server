import { Sidebar } from "@/src/components/common/SIdebar";
import React from "react";

export default function layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-screen w-full bg-black p-4">
      <div className="h-full w-full rounded-2xl flex overflow-hidden">
        <Sidebar />
        <main className="flex-1 bg-[#eef7f2] p-6 overflow-y-auto rounded-xl border border-black/10">
          {children}
        </main>
      </div>
    </div>
  );
}
