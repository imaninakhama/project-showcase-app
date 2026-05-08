import { useState } from "react";

function AddProject({ addProject }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [githubLink, setGithubLink] = useState("");
  const [error, setError] = useState("")
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !description ||!githubLink){
        setError("All fields are required")
        return;
    }

    if ( !githubLink.startsWith ("http://") &&!githubLink.startsWith ("https://"))
    {
        setError("Invalid GitHub link")
        return;
    }

    const newProject = {
      id: Date.now(),
      title,
      description,
      githubLink,
    };

    addProject(newProject);

    setTitle("");
    setDescription("");
    setGithubLink("");
    setError("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#100C08]  border-[#CA3F16] rounded-2xl p-6 mb-8"
    >
      <h2 className="text-xl font-semibold mb-4 text-[#F3F4F5]">Add Project</h2>

      <input
        type="text"
        placeholder="Title"
        className="w-full bg-[#1A120D] border-[#95122C] text-[#F3F4F5] p-3 rounded-xl mb-4 focus:outline-none focus:border-[#FF9408]"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Description"
        className="w-full bg-[#1A120D] border-[#95122C] text-[#F3F4F5] p-3 rounded-xl mb-4 focus:outline-none focus:border-[#FF9408]"
        rows="4"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      ></textarea>

      <input
        type="text"
        placeholder="GitHub Link"
        className="w-full bg-[#1A120D] border-[#95122C] text-[#F3F4F5] p-3 rounded-xl mb-4 focus:outline-none focus:border-[#FF9408]"
        value={githubLink}
        onChange={(e) => setGithubLink(e.target.value)}
      />
      {error && (
        <p className="text-red-500 text-sm">{error}</p>
      )}
      <button
        type="submit"
        className="w-full bg-linear-to-r from-[#FF9408] to-[#95122C] text-white px-4 py-2 rounded-lg"
      >
        Add
      </button>
    </form>
  );
}

export default AddProject;