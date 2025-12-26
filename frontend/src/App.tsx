import type { FC } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import routes from "./pages/AllRoutes";
import { Toaster } from "react-hot-toast";

const App: FC = () => {
  const router = createBrowserRouter(routes);
  return <>
  <Toaster
        position="top-center"
        toastOptions={{
          duration: 3000,
          style: {
            borderRadius: "10px",
            background: "#fff",
            color: "#333",
          },
        }}
      />
      <RouterProvider router={router} />
  </>;
};

export default App;
