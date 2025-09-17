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
