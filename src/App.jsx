import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
//import { Button } from "@/components/ui/button";
import AppLayout from "./layouts/app.layout";
import { ThemeProvider } from "@/components/ui/theme-provider";
import JobListing from "./pages/job-listing";
import PostJob from "./pages/post-job";
import MyJobs from "./pages/myjob";
import LandingPage from "./pages/landing";
import Onboarding from "./pages/onboarding";
import JobPage from "./pages/job";
import SavedJobs from "./pages/saved.job";
import ProtectedRoute from "./components/ui/protected-route";



const router = createBrowserRouter([
  {
    element:<AppLayout/>,
    children:[
      {
        path:"/",
        element:<LandingPage />,
      },
      {
        path:"/onboarding",
        element: (
        <ProtectedRoute>
          <Onboarding />
          </ProtectedRoute>
        ),
      },
      {
        path:"/jobs",
        element: (<ProtectedRoute>
          <JobListing />
          </ProtectedRoute>
          ),
      },
      {
        path:"/job/:id",
        element: (
          <ProtectedRoute>
            <JobPage />
          </ProtectedRoute>
        ),
      },
      {
        path:"/post-job",
        element: (<ProtectedRoute>
          <PostJob />
        </ProtectedRoute>),
      },
      {
        path:"/saved.job",
        element: (
          <ProtectedRoute>
            <SavedJobs/>
          </ProtectedRoute>
        ),
      },
      {
        path:"/myjob",
        element: (
          <ProtectedRoute>
            <MyJobs />
          </ProtectedRoute>
        ),
      },
    ],
  },
]);
function App() {
  return(
     <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <RouterProvider router={router}/>
    </ThemeProvider>
  );
}

export default App;
