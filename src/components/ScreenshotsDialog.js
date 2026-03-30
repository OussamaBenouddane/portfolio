"use client";
import React, {
  useRef,
  forwardRef,
  useImperativeHandle,
  useState,
  useEffect,
} from "react";
import Image from "next/image"; // used for thumbnails only
import "./styles/screenshots-dialog.css";

export const ScreenshotsDialog = forwardRef(({ screenshots }, ref) => {
  const dialogRef = useRef(null);
  const [index, setIndex] = useState(0);
  const touchStartX = useRef(null);

  function show() {
    dialogRef.current?.showModal();
  }

  function close() {
    dialogRef.current?.close();
  }

  function next() {
    setIndex((i) => (i + 1) % screenshots.length);
  }

  function prev() {
    setIndex((i) => (i - 1 + screenshots.length) % screenshots.length);
  }

  useImperativeHandle(ref, () => ({
    show,
    close,
  }));

  // keyboard navigation
  useEffect(() => {
    function handleKey(e) {
      if (!dialogRef.current?.open) return;
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "Escape") close();
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  // swipe navigation
  function handleTouchStart(e) {
    touchStartX.current = e.touches[0].clientX;
  }

  function handleTouchEnd(e) {
    const endX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - endX;
    if (diff > 50) next();
    if (diff < -50) prev();
  }

  // clicking on the backdrop (the <dialog> element itself) closes the dialog
  function handleDialogClick(e) {
    if (e.target === dialogRef.current) close();
  }

  return (
    <dialog
      ref={dialogRef}
      className="screenshots-dialog"
      onClick={handleDialogClick}
    >
      {/* inner wrapper stops clicks from bubbling up to the dialog backdrop */}
      <div className="dialog-inner">
        <button className="close-btn" onClick={(e) => {
          e.stopPropagation();
          close();
        }} aria-label="Close">
          ✕
        </button>

        <div
          className="viewer"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <button
            className="nav left"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous"
          >
            ‹
          </button>

          <div className="image-container">
            {/* Plain img so CSS max-width/max-height control natural sizing for any aspect ratio */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/screenshots/${screenshots[index]}`}
              alt={`Screenshot ${index + 1} of ${screenshots.length}`}
              className="viewer-image"
            />
          </div>

          <button
            className="nav right"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next"
          >
            ›
          </button>
        </div>

        <div className="counter">
          {index + 1} / {screenshots.length}
        </div>

        <div className="thumbnails">
          {screenshots.map((img, i) => (
            <button
              key={i}
              className={`thumb ${i === index ? "active" : ""}`}
              onClick={(e) => {
                e.stopPropagation();
                setIndex(i);
              }}
              aria-label={`Go to screenshot ${i + 1}`}
            >
              <Image
                src={`/screenshots/${img}`}
                width={80}
                height={52}
                alt=""
                className="thumb-img"
              />
            </button>
          ))}
        </div>
      </div>
    </dialog>
  );
});