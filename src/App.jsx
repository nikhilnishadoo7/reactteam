import { BrowserRouter, Routes, Route, NavLink } from "react-router";
import './App.css';
import { TeamAdd } from "./components/teamAdd";
import { Home } from "./components/Home";
import { CiSettings } from "react-icons/ci";
import { MdOutlineDashboard } from "react-icons/md";
import { useState } from "react";

function App() {

  let [teams, setTeams] = useState([
    { name: "Frontend Team", tasks: [] },
    { name: "Backend Team", tasks: [] },
  ]);

  let [selectedTeam, setSelectedTeam] = useState("Frontend Team");

  return (
    <BrowserRouter>

      <nav className="bg-[#0f172a] h-screen w-1/4 border-r-2 border-y-white fixed">
        <h1 className="text-3xl text-[#0ccaf0] font-bold p-6">
          DashBoard UI
        </h1>

        <div className="flex items-center justify-center p-4 text-3xl gap-2 text-[#0ccaf0] hover:bg-[#13283f] rounded-md">
          <MdOutlineDashboard />
          <NavLink to="/">Dashboard</NavLink>
        </div>

        <div className="flex p-4 text-3xl justify-center items-center gap-1 text-[#0ccaf0] hover:bg-[#13283f] rounded-md">
          <CiSettings />
          <NavLink to="/team">Team Setting</NavLink>
        </div>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <Home
              teams={teams}
              setTeams={setTeams}
              selectedTeam={selectedTeam}
              setSelectedTeam={setSelectedTeam}
            />
          }
        />
        <Route
          path="/team"
          element={
            <TeamAdd
              teams={teams}
              setTeams={setTeams}
            />
          }
        />
      </Routes>

    </BrowserRouter>
  );
}

export default App;
