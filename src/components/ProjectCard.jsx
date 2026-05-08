function ProjectCard({ project, deleteProject }) {
  return (
    <div className="relative bg-[#1A120D] border-2 border-[#95122C] rounded-2xl p-5 hover:border-[#CA3F16] transition mb-4 ">
      
    <button 
       onClick={() => deleteProject(project.id)}
       className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded text-sm">
        delete
        </button>
      

      <div>
        <h3 className="text-2xl font-bold text-[#F3F4F5] mb-2">{project.title}</h3>
        <p className="text-gray-300 leading-relaxed mb-3">
          {project.description}
        </p>
        <a
          href={project.githubLink}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#CA3F16] hover:text-[#CA3F16] font-semibold"
        >
          View on GitHub
        </a>
      </div>
    </div>
  );
}

export default ProjectCard;