import React from "react";
import Image from "next/image";
import "@/components/styles/project-card.css";
import Link from "next/link";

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
        <Link href={data.link}>
          <button>GitHub Link</button>
        </Link>
      </div>
      <div className="project-img">
        <Image
          src={`/screenshots/${data.image}`}
          width={150}
          height={200}
          alt=""
          loading="eager"
        />
      </div>
    </div>
  );
};
