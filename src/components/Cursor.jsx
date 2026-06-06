import { useEffect, useState } from "react";

export default function Cursor() {
  const [position, setPosition] =
    useState({
      x: 0,
      y: 0,
    });

  const [hovered, setHovered] =
    useState(false);

  const [clicked, setClicked] =
    useState(false);

  useEffect(() => {
    const moveCursor = (e) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      });

      /* Detect interactive elements */
      const target = e.target;

      const isInteractive =
        target.closest(
          "button, a, input, textarea"
        );

      setHovered(!!isInteractive);
    };

    const mouseDown = () =>
      setClicked(true);

    const mouseUp = () =>
      setClicked(false);

    window.addEventListener(
      "mousemove",
      moveCursor
    );

    window.addEventListener(
      "mousedown",
      mouseDown
    );

    window.addEventListener(
      "mouseup",
      mouseUp
    );

    return () => {
      window.removeEventListener(
        "mousemove",
        moveCursor
      );

      window.removeEventListener(
        "mousedown",
        mouseDown
      );

      window.removeEventListener(
        "mouseup",
        mouseUp
      );
    };
  }, []);

  return (
    <>
      {/* OUTER RING */}
      <div
        className={`cursor-outer
        ${hovered ? "hover" : ""}
        ${clicked ? "clicked" : ""}
        `}
        style={{
          left: position.x,
          top: position.y,
        }}
      />

      {/* INNER DOT */}
      <div
        className={`cursor-inner
        ${hovered ? "hover" : ""}
        `}
        style={{
          left: position.x,
          top: position.y,
        }}
      />
    </>
  );
}