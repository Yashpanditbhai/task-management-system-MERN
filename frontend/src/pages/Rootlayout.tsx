import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../hooks/reduxHooks";
import { fetchLoggedInUser } from "../store/auth/loginSlice";
import Header from "../components/Header";

const Rootlayout = () => {
  const dispatch = useAppDispatch();
  const { user, token } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (token && !user) {
      dispatch(fetchLoggedInUser());
    }
  }, [token, user, dispatch]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* HEADER */}
      <Header />

      {/* CONTENT */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-6">
        <Outlet />
      </main>

      {/* FOOTER */}
      <footer className="text-center text-sm text-gray-500 py-3">
        © {new Date().getFullYear()} Todo App · Built with MERN
      </footer>
    </div>
  );
};

export default Rootlayout;
