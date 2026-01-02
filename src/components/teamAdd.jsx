import React, { useState } from "react";

export const TeamAdd = ({ teams, setTeams }) => {

  const [deptName, setDeptName] = useState("");

  const handleCreateDepartment = () => {
    if (!deptName.trim()) return;

    const newTeam = {
      name: deptName,
      tasks: [],
    };

    setTeams([...teams, newTeam]);
    setDeptName("");
  };

  const getProgress = (tasks) => {
    if (tasks.length === 0) return 0;

    const completed = tasks.filter(task => task.done).length;
    return Math.round((completed / tasks.length) * 100);
  };

  return (
    <div className="bg-[#0f172a] w-3/4 min-h-screen absolute left-1/4 top-0 p-10 text-white">
      <h1 className="text-4xl font-bold mb-10">
        Analytics & Settings
      </h1>

      <div className="grid grid-cols-2 gap-8">
        <div className="bg-[#2a2f35] rounded-xl p-6">
          <h2 className="text-cyan-400 mb-4">
            + Create New Department
          </h2>

          <input
            value={deptName}
            onChange={(e) => setDeptName(e.target.value)}
            className="w-full bg-transparent border border-gray-500 p-2 rounded-md mb-4 outline-none"
            placeholder="Department name"
          />

          <button
            onClick={handleCreateDepartment}
            className="w-full bg-cyan-500 text-black py-2 rounded-md font-semibold"
          >
            Build Team
          </button>
        </div>

        {/* Team Performance */}
        <div className="bg-[#2a2f35] rounded-xl p-6">
          <h2 className="text-cyan-400 mb-4">
            📈 Team Performance
          </h2>

          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-400 border-b border-gray-600">
                <th className="pb-2">TEAM</th>
                <th className="pb-2">TASKS</th>
                <th className="pb-2">PROGRESS</th>
              </tr>
            </thead>

            <tbody>
              {teams.map((team, index) => {
                const percent = getProgress(team.tasks);

                return (
                  <tr key={index} className="h-12">
                    <td>{team.name}</td>
                    <td>{team.tasks.length}</td>
                    <td>
                      <div className="bg-gray-700 h-2 rounded-full w-full">
                        <div
                          className="bg-cyan-400 h-2 rounded-full transition-all"
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                      <span className="text-sm text-cyan-400">
                        {percent}%
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>

          </table>
        </div>

      </div>
    </div>
  );
};
