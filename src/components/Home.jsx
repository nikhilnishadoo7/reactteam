import React from "react";
import { BsBullseye } from "react-icons/bs";
import { MdDeleteOutline } from "react-icons/md";
import { IoMdDoneAll } from "react-icons/io";
import { HiOutlineBolt } from "react-icons/hi2";

export const Home = ({ teams, setTeams, selectedTeam, setSelectedTeam }) => {

  const currentTeam = teams.find((t) => t.name === selectedTeam);

  console.log(currentTeam);
  const todoList = currentTeam?.tasks || [];

  console.log(todoList);

  const completedTasks = todoList.filter(task => task.done).length;

const teamHealth =
  todoList.length === 0
    ? 0
    : Math.round((completedTasks / todoList.length) * 100);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newtodo = e.target.newtodo.value;
    if (!newtodo) return;

    const updatedTeams = teams.map((team) =>
      team.name === selectedTeam
        ? {
            ...team,
            tasks: [...team.tasks, { text: newtodo, done: false }],
          }
        : team
    );
    console.log(updatedTeams);
    setTeams(updatedTeams);
    e.target.newtodo.value = "";
  };
  console.log(selectedTeam);

  return (
    <div className="bg-[#0f172a] w-3/4 min-h-screen absolute left-1/4 top-0 flex flex-col items-center">

      <h1 className="text-5xl text-white font-bold p-16">
        {selectedTeam}
      </h1>

      <div>
        <label className="text-[#0ccaf0] mr-3">Switch team</label>
        <select
          value={selectedTeam}
          onChange={(e) => setSelectedTeam(e.target.value)}
          className="text-[#0ccaf0] bg-[#1b2336] h-10 p-2 border border-white rounded-md"
        >
          {teams.map((team, index) => (
            <option key={index} value={team.name}>
              {team.name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-6 mt-8">

        <div className="h-24 w-60 bg-[#1b2336] flex items-center rounded-md">
          <div className="h-16 w-16 bg-[#0ea5e9] rounded-md flex items-center justify-center m-4">
            <HiOutlineBolt className="text-4xl text-white" />
          </div>
          <div>
            <p className="text-[#8997ac] font-bold">TOTAL TASKS</p>
            <p className="text-2xl text-white font-bold">
              {todoList.length}
            </p>
          </div>
        </div>
        <div className="h-24 w-60 bg-[#1b2336] flex items-center rounded-md">
  <div className="h-16 w-16 bg-[#10ba82] rounded-md flex items-center justify-center m-4">
    <BsBullseye className="text-4xl text-white" />
  </div>
  <div>
    <p className="text-[#8997ac] font-bold">TEAM HEALTH</p>
    <p className="text-2xl text-white font-bold">
      {teamHealth}%
    </p>
  </div>
</div>


      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-[#1b2336] mt-10 h-16 w-96 flex items-center justify-center rounded-md"
      >
        <input
          type="text"
          name="newtodo"
          placeholder="Leave a task..."
          className="bg-[#1b2336] border border-white text-white rounded-md p-2 h-8 w-56 outline-none"
        />
        <button className="bg-[#0ccaf0] h-8 w-20 ml-4 rounded-md font-semibold">
          Assign
        </button>
      </form>

      <div className="bg-[#1b2336] w-96 rounded-md mt-8 p-4">
        <div className="text-white border-b border-gray-700 flex justify-evenly font-bold pb-2">
          <span>ID</span>
          <span>TASK</span>
          <span>STATUS</span>
          <span>ACTION</span>
        </div>

        <ol>
          {todoList.map((task, index) => (
            <Todomaplist
              key={index}
              valuee={task}
              indexnumber={index}
              indexdel={index}
              teams={teams}
              setTeams={setTeams}
              selectedTeam={selectedTeam}
            />
          ))}
        </ol>

      </div>
    </div>
  );
};

function Todomaplist({
  valuee,
  indexnumber,
  indexdel,
  teams,
  setTeams,
  selectedTeam,
}) {

  const toggleDone = () => {
    const updatedTeams = teams.map((team) =>
      team.name === selectedTeam
        ? {
            ...team,
            tasks: team.tasks.map((task, i) =>
              i === indexdel ? { ...task, done: !task.done } : task
            ),
          }
        : team
    );

    setTeams(updatedTeams);
  };

  const deleteTodo = () => {
    const updatedTeams = teams.map((team) =>
      team.name === selectedTeam
        ? {
            ...team,
            tasks: team.tasks.filter((_, i) => i !== indexdel),
          }
        : team
    );

    setTeams(updatedTeams);
  };

  return (
    <li className="flex justify-evenly items-center text-white p-2">
      <span className="text-[#0ccaf0] font-bold">#{indexnumber + 1}</span>

      <span className={valuee.done ? "line-through text-gray-400" : ""}>
        {valuee.text}
      </span>

      <span onClick={toggleDone}>
        {valuee.done ? (
          <button className="bg-green-500 px-2 py-1 rounded-md">
            Completed
          </button>
        ) : (
          <button className="bg-red-400 px-2 py-1 rounded-md text-black">
            Incompleted
          </button>
        )}
      </span>

      <div className="flex gap-2 text-2xl">
        <button className="text-red-500" onClick={deleteTodo}>
          <MdDeleteOutline />
        </button>
        <button className="text-green-600" onClick={toggleDone}>
          <IoMdDoneAll />
        </button>
      </div>
    </li>
  );
}
