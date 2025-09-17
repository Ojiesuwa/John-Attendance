import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Dashboard from "./pages/Dashboard/Dashboard";
import Sidebar from "./components/Sidebar/Sidebar";
import Attendance from "./pages/Attendance/Attendance";
import Eligibility from "./pages/Eligibility/Eligibility";
import AddStudent from "./components/overlay/AddStudent/AddStudent";
import { ToastContainer, Slide } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useEffect } from "react";

function App() {
  const routes = [
    {
      path: "/",
      component: <Dashboard />,
    },
    {
      path: "/attendance",
      component: <Attendance />,
    },
    {
      path: "/eligibility",
      component: <Eligibility />,
    },
  ];

  useEffect(() => {
    const ws = new WebSocket("wss://backendapi.com/api/addStudentSocket");

    ws.onopen = () => {
      console.log("✅ WebSocket connected");
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);

        if (data && typeof data.id === "number") {
          const url = new URL(window.location.href);
          url.searchParams.set("addStudentId", data.id.toString());
          window.history.pushState({}, "", url);
          console.log("📌 Updated URL with ID:", data.id);
        }
      } catch (err) {
        console.error("❌ Error parsing message:", err);
      }
    };

    ws.onerror = (error) => {
      console.error("❌ WebSocket error:", error);
    };

    ws.onclose = () => {
      console.log("🔌 WebSocket disconnected");
    };

    return () => {
      ws.close();
    };
  }, []);

  return (
    <div className={"app"}>
      <BrowserRouter>
        <Sidebar />
        <AddStudent />
        <Routes>
          {routes.map((data) => (
            <Route path={data.path} element={data.component} />
          ))}
        </Routes>
        <ToastContainer
          position={"top-center"}
          autoClose={3000}
          hideProgressBar={true}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          draggable
          pauseOnHover
          theme="dark"
          transition={Slide}
          closeButton={false}
        />
      </BrowserRouter>
    </div>
  );
}

export default App;
