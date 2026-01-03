"use client";

import { usePathname } from "next/navigation";
import Nav from "./Nav";
import Footer from "./Footer";

export default function ConditionalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isLoginPage =
    pathname === "/login" ||
    pathname === "/login/otp" ||
    pathname === "/sign-in";

  return (
    <>
      {!isLoginPage && <Nav />}
      <main className={isLoginPage ? "w-full h-screen" : "flex-1 w-full"}>
        {children}
      </main>
      {!isLoginPage && <Footer />}
    </>
  );
}
