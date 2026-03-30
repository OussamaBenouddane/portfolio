import React from "react";
import "@/components/styles/project-card.css";
import Link from "next/link";
import ProjectImage from "./ProjectImage";

export const ProjectCard = ({ data }) => {
  return (
    <div className="project-card">
      <div className="project-info">
        <div className="project-title">{data.title}</div>
        <div className="project-description">{data.description}</div>
        <div className="project-technologies">
          {data.technologies.map((tech, index) => (
            <div key={index} className="technology">
              {tech}
            </div>
          ))}
        </div>
        <Link href={data.link} target="_blank" className="repo-link">
          <button>GitHub Link</button>
        </Link>
      </div>
      <ProjectImage coverImage={data.cover_image} screenshots={data.screenshots} />
    </div>
  );
};


