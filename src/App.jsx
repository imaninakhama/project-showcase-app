import { useState } from "react";
import Header from "./components/Header";
import AddProject from "./components/AddProject";
import SearchBar from "./components/SearchBar";
import ProjectList from "./components/ProjectList";

function App() {
    const [projects, setProjects] = useState([])
  
  const [search, setSearch] = useState("");

  const addProject = (project) => {
    setProjects([...projects, project]);
  };

  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(search.toLowerCase())
  );

  const deleteProject = (id) => {
    setProjects(projects.filter((project)=> project.id !== id));
  }

  return (
    <div className="min-h-screen bg-[#100C08] flex justify-center items-center  text-[#F3F4F5]p-6">
      <div className="w-full max-w-3xl bg-[#1A120D] rounded-2xl shadow-2xl p-6" border="2" borderColor="[#95122C]">
        <Header />

        <AddProject addProject={addProject} />

        {projects.length > 0 && (
            <SearchBar 
            search={search}
            setSearch={setSearch}
            />
        )}

        <ProjectList 
        projects={filteredProjects} 
        deleteProject={deleteProject}/>
      </div>
    </div>
  );
}

export default App;

