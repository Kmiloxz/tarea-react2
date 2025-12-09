import React, { ReactNode } from "react";
import './estilos.css'; 
import { Navbar } from "@/components/layout/Navbar";
interface LayoutProps {
  children: ReactNode;
}

export default function MedellinLayout({ children }: LayoutProps) {
  return (
    <section>
      {children}

             
    </section>
  );
}
