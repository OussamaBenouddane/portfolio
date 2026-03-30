"use client";
import Image from "next/image";
import { ScreenshotsDialog } from "./ScreenshotsDialog";
import { useRef } from "react";

export default function ProjectImage({ coverImage, screenshots }) {
  const dialogRef = useRef(null);

  return (
    <div className="project-img" onClick={() => dialogRef.current?.show()}>
      <Image
        src={`/screenshots/${coverImage}`}
        width={200}
        height={250}
        alt=""
        loading="eager"
        className="screenshot"
      />
      <ScreenshotsDialog ref={dialogRef} screenshots={screenshots} />
    </div>
  );
}
