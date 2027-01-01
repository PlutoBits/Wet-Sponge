// import "./components/components.css";
// import "./pages/pages.css";
import NavBar from "./assets/components/NavBar";
import { Routes, Route, Navigate, BrowserRouter } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { PagesContent } from "./assets/types/Types";
import NotFoundPage from "./assets/pages/NotFoundPage";
import "./assets/pages/pages.css";
import "./assets/components/components.css";
import "react-loading-skeleton/dist/skeleton.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { UserProvider } from "#/assets/components/AccountContext.tsx";
import { SkeletonTheme } from "react-loading-skeleton";
import ErrorBoundary from "./ErrorBoundary";
import { Suspense } from "react";
import Face from "./assets/components/Face";

const queryClient = new QueryClient();

function App() {
  return (
    <>
      <ErrorBoundary>
        <SkeletonTheme
          baseColor="#202020"
          highlightColor="#262626"
          borderRadius="4px"
        >
          <UserProvider>
            <QueryClientProvider client={queryClient}>
              <ToastContainer theme="dark" position="bottom-right" />
              <BrowserRouter>
                <NavBar />
                <main>
                  <Suspense
                    fallback={
                      <div className="SuspenseBody">
                        <Face text="Loading" type="happy" margin="auto" />
                      </div>
                    }
                  >
                    <Routes>
                      {PagesContent.map((Content, i) => (
                        <Route
                          path={Content.name}
                          element={Content.element}
                          key={i}
                        />
                      ))}
                      <Route
                        path="/auto"
                        element={
                          <div className="SuspenseBody">
                            <Face text="Loading" type="happy" margin="auto" />
                          </div>
                        }
                      />
                      <Route
                        path="/"
                        element={<Navigate to="/Home" replace />}
                      />
                      <Route path="/404" element={<NotFoundPage />} />
                      <Route path="*" element={<NotFoundPage />} />
                    </Routes>
                  </Suspense>
                </main>
              </BrowserRouter>
            </QueryClientProvider>
          </UserProvider>
        </SkeletonTheme>
      </ErrorBoundary>
    </>
  );
}

export default App;
/* rafce */
