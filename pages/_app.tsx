import type { AppProps } from "next/app";
import { ThirdwebProvider } from "@thirdweb-dev/react";
import "../styles/globals.css";
import { Navbar } from "../components/Navbar/Navbar";
import ErrorBoundary from "../components/ErrorBoundary/ErrorBoundary";
import { env } from "../util/env";

// This is the chain your dApp will work on.
// Change this to the chain your app is built for.
// You can also import additional chains from `@thirdweb-dev/chains` and pass them directly.
const activeChain = "binance";

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <ErrorBoundary>
      <ThirdwebProvider 
        activeChain={activeChain} 
        clientId={env.NEXT_PUBLIC_THIRDWEB_CLIENT_ID} 
        secretKey={env.TW_SECRET_KEY}
      >
        <Navbar />
        <Component {...pageProps} />
      </ThirdwebProvider>
    </ErrorBoundary>
  );
}

export default MyApp;