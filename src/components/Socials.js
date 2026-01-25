import { about } from "@/app/portfolio";
import React from "react";
import Image from "next/image";
import "@/components/styles/socials.css";

export const Socials = () => {
  return (
    <ul className="socials">
      {Object.entries(about.contacts).map(([key, value]) => (
        <li key={key}>
          <Image
            src={`/socials/${value.logo}`}
            width={40}
            height={40}
            alt={key}
            className="social-img"
          />
        </li>
      ))}
    </ul>
  );
};
