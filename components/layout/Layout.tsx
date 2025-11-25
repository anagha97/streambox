// components/layout/Layout.tsx
import React, { ReactNode } from "react";
import Navbar from "./Navbar";

type LayoutProps = {
  children: ReactNode;
};

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 via-black to-zinc-950">
      <Navbar />
      <main className="relative pt-16 md:pt-20">
        {children}
      </main>
    </div>
  );
};

export default Layout;