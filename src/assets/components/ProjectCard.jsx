import { useNavigate } from 'react-router';

const ProjectCard = ({ project }) => {
  const navigate = useNavigate();
  if (!project) return null;

  const coverImage =
    project.images?.length > 0
      ? project.images[0]
      : 'https://via.placeholder.com/400x200?text=No+Image';

  return (
    <article
      onClick={() => navigate('/project_info', { state: project })}
      className="w-[400px] h-[440px] rounded-xl border bg-white shadow-sm hover:shadow-md transition cursor-pointer flex flex-col"
    >
      <div className="w-full h-[200px] bg-gray-100 overflow-hidden rounded-t-xl">
        <img
          src={coverImage}
          alt={project.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-5 h-[220px] flex flex-col justify-between overflow-hidden">
        <div>
          <div className="flex flex-wrap gap-1.5 mb-3">
            {project.categories?.map((cat, index) => (
              <span
                key={index}
                className="text-xs font-semibold uppercase px-2.5 py-0.5 rounded-full bg-orange-50 text-orange-600"
              >
                {cat}
              </span>
            ))}
          </div>

          <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
            {project.title}
          </h3>

          <p className="text-sm text-gray-600 mb-4 line-clamp-2">
            {project.description_brief}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 pt-3 border-t border-gray-100">
          {project.technologies_used?.map((tech, index) => (
            <span
              key={index}
              className="text-xs font-medium text-gray-600 bg-gray-100 px-2 py-1 rounded"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>


  );
};

export default ProjectCard;
