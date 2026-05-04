import ProjectForm from "../components/ProjectForm";
import SearchBar from "../components/SearchBar";
import ProjectList from "../components/ProjectList";

function Home({ projects, onAddProject, onDelete, search, setSearch }) {
  return (
    <div className="container">
      <h1>Personal Project Showcase App</h1>

      {/* COMPONENT: form */}
      <ProjectForm onAddProject={onAddProject} />

      {/* COMPONENT: search */}
      <SearchBar search={search} setSearch={setSearch} />

      {/* COMPONENT: list */}
      <ProjectList projects={projects} onDelete={onDelete} />
    </div>
  );
}

export default Home;