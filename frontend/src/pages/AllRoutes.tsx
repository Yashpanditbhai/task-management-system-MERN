import PrivateRoute from "../routes/PrivateRoute";
import PublicRoute from "../routes/PublicRoute";
import AuthPage from "./AuthPage";
import Rootlayout from "./Rootlayout";
import TaskPage from "./TaskPage";

const routes = [
  {
    element: <PublicRoute />,
    children: [
      {
        path: "/login",
        element: <AuthPage />,
      },
    ],
  },
  {
    path: "/",
    element: <PrivateRoute />, // Protect the RootLayout route with PrivateRoute
    children: [
      {
        path: "/",
        element: <Rootlayout />,
        children: [
          {
            index: true,
            element: <TaskPage />,
          },
        ],
      },
    ],
  },
];
export default routes;
