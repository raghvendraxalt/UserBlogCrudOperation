import type { AppProps } from "next/app";
import { ThemeProvider } from "@mui/material";
import { theme } from "../styles/theme";
import Navbar from "../components/Navbar";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider theme={theme}>
      <Navbar />
      <Component {...pageProps} />
    </ThemeProvider>
  );
}
