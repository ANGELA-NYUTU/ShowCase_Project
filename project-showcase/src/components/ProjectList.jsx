import ProjectItem from "./ProjectItem";

function ProjectList({ projects, onDelete }) {
  return (
    <div className="card">
      {projects.map((project) => (
        <ProjectItem
          key={project.id} // REQUIRED in lists
          project={project}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default ProjectList;