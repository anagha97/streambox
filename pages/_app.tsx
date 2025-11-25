// pages/_app.tsx
import type { AppProps } from "next/app";
import "@/styles/globals.css";
import { AuthProvider } from "@/context/AuthContext";
import Navbar from "@/components/layout/Navbar";
import { useRouter } from "next/router";

export default function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const isAuthPage = router.pathname.startsWith("/auth");

  return (
    <AuthProvider>
      {!isAuthPage && <Navbar />}
      <Component {...pageProps} />
    </AuthProvider>
  );
}
