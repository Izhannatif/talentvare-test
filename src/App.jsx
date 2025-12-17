import "./App.css";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import JobDashboard from "./JobDashboard";

function App() {
  return (
    <>
      <Navbar />
      <div className="bg-soft-white px-10 py-5 min-h-screen">
        <JobDashboard />
      </div>
    </>
  );
}

export default App;
