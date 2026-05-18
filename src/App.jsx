import { Route, Routes, useNavigate, Navigate } from "react-router";
import HomePage from "./assets/pages/HomePage";
import Projects from "./assets/pages/Projects";
import ProjectInfo from "./assets/pages/ProjectInfo";
import Experience from "./assets/pages/Experience";

const App = () => {

  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage></HomePage>}></Route>
        <Route path="/projects" element={<Projects></Projects>}></Route>
        <Route path="/project_info" element={<ProjectInfo />} />
        <Route path="/experience" element={<Experience></Experience>} />


        {/* <Route path="/signup" element={<SignUp onSignUp={handleSignup} API_URL="http://localhost:3001"></SignUp>}></Route> */}
      </Routes>
    </>
  )
}

export default App;