import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
// Ensure all these imports match your actual file names in the 'pages' folder!
import Home from "./pages/home";
import Login from "./pages/login";
import Signup from "./pages/signup";
import StudentDashboard from "./pages/StudentDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";
import CreateCourse from "./pages/CreateCourse";
import Profile from "./pages/Profile";
import EditProfile from "./pages/EditProfile";
import EnrollCourse from "./pages/EnrollCourse";
import DownloadedFiles from "./pages/DownloadedFiles";
import ErrorBoundary from "./components/ErrorBoundary";

function App() {
  return (
    <Router>
      <ErrorBoundary>
        <Routes>
          {/* Root /home routes */}
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />

          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/student-dashboard" element={<StudentDashboard />} />
          <Route path="/teacher-dashboard" element={<TeacherDashboard />} />
          <Route path="/create-course" element={<CreateCourse />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/edit-profile" element={<EditProfile />} />
          <Route path="/enroll-course" element={<EnrollCourse />} />
          <Route path="/downloaded-files" element={<DownloadedFiles />} />
          
          {/* Catch-all for typos */}
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </ErrorBoundary>
    </Router>
  );
}

export default App;