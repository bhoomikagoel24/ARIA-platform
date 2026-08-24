import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/context/ThemeContext";
import { RootLayout } from "@/layouts/RootLayout";
import { Home } from "@/pages/Home";

/**
 * Router is included now even though the current experience is a single
 * scrolling page, so that later modules (e.g. a standalone Module 9 code
 * explorer, or a dedicated /demo deep-dive) can add a route without a
 * restructure. No routes exist yet beyond "/".
 */
export function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <RootLayout>
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </RootLayout>
      </BrowserRouter>
    </ThemeProvider>
  );
}
