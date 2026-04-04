import { createBrowserRouter, RouterProvider } from "react-router-dom";
import CustomButton from "./components/button/CustomButton";
import CustomTab from "./components/tab/CustomTab";
import Dashboard from "./page/Dashboard/Dashboard";
import Home from "./page";
import FileUploader from "./page/fileUploader";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    children: [
      {
        path: "/file-uploader",
        element: <FileUploader />,
      },
      {
        path: "/mui",
        element: <Dashboard />,
        children: [
          {
            path: "tab",
            element: <CustomTab />,
          },
          { path: "button", element: <CustomButton /> },
        ],
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
