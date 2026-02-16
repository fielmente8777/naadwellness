"use client";

import { useWebContext } from "@/context-api/WebContext";
import Image from "next/image";
import { MdClose, MdChevronLeft, MdChevronRight } from "react-icons/md";
import { useState, useRef } from "react";

const ZOOM_SCALE = 2;

const ImagePopUp = () => {
  const {
    isOpenImagePopup,
    setIsOpenImagePopup,
    imgCurrentIndex,
    imageArray,
    setImgCurrentIndex,
  } = useWebContext();

  const currentIndex = imgCurrentIndex ?? 0;
  const src = imageArray[currentIndex] ?? "/WhatsApp-Image-2026-01-09-at-17.20.58.jpeg";

  const [isZoomed, setIsZoomed] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const startPos = useRef({ x: 0, y: 0 });
  const didDrag = useRef(false);
  const touchStartX = useRef(0);

  //   if (!isOpenImagePopup || !src) return null;

  // ================= ZOOM TOGGLE =================

  const handleZoomToggle = () => {
    if (didDrag.current) return; // prevent zoom toggle after drag
    setIsZoomed((prev) => !prev);
    setPosition({ x: 0, y: 0 });
  };

  // ================= DESKTOP DRAG =================

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!isZoomed) return;

    setIsDragging(true);
    didDrag.current = false;

    startPos.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !isZoomed) return;

    didDrag.current = true;

    const newX = e.clientX - startPos.current.x;
    const newY = e.clientY - startPos.current.y;

    // Clamp boundaries based on zoom
    const maxX = (window.innerWidth * (ZOOM_SCALE - 1)) / 4;
    const maxY = (window.innerHeight * (ZOOM_SCALE - 1)) / 4;

    setPosition({
      x: Math.max(Math.min(newX, maxX), -maxX),
      y: Math.max(Math.min(newY, maxY), -maxY),
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // ================= MOBILE SWIPE =================

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const delta = touchStartX.current - e.changedTouches[0].clientX;

    if (delta > 50 && currentIndex < imageArray.length - 1) {
      setImgCurrentIndex(currentIndex + 1);
    }

    if (delta < -50 && currentIndex > 0) {
      setImgCurrentIndex(currentIndex - 1);
    }
  };

  // ================= NAVIGATION =================

  const handleNextImage = () => {
    if (currentIndex < imageArray.length - 1) {
      setImgCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrevImage = () => {
    if (currentIndex > 0) {
      setImgCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <div
      className={`fixed inset-0 flex items-center justify-center z-50 bg-black/80 backdrop-blur-sm duration-300 ease-in-out transform transition-all ${isOpenImagePopup && src ? "visible opacity-100 scale-100" : "invisible opacity-0 scale-95"}`}
    >
      <div className="relative w-full flex items-center justify-center max-w-7xl px-4">
        {/* Close */}
        <button
          onClick={() => setIsOpenImagePopup(false)}
          className="absolute top-4 right-4 text-4xl text-white z-20"
        >
          <MdClose />
        </button>

        {/* Prev */}
        {currentIndex > 0 && (
          <button
            onClick={handlePrevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-5xl text-white z-20"
          >
            <MdChevronLeft />
          </button>
        )}

        {/* Next */}
        {currentIndex < imageArray.length - 1 && (
          <button
            onClick={handleNextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-5xl text-white z-20"
          >
            <MdChevronRight />
          </button>
        )}

        {/* Image Container */}
        <div
          className="relative w-full aspect-[4/2.5] max-w-5xl overflow-hidden"
          onClick={handleZoomToggle}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <Image
            src={src}
            alt="Preview"
            fill
            priority
            draggable={false}
            className={`object-contain select-none transition-transform duration-300 ease-linear ${
              isZoomed
                ? isDragging
                  ? "cursor-grabbing"
                  : "cursor-grab"
                : "cursor-zoom-in"
            }`}
            style={{
              transform: `
                translate(${position.x}px, ${position.y}px)
                scale(${isZoomed ? ZOOM_SCALE : 1})
              `,
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default ImagePopUp;
