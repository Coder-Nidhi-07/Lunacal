import { useState } from "react";
import { ArrowLeft, ArrowRight, Plus } from "lucide-react";
import question from "../assets/question.png";
import blocks from "../assets/blocks.png";
import gallery from "../assets/gallery.png";
import "../styles/scrollbar.css";

export default function GalleryWidget() {
  const [images, setImages] = useState([gallery, gallery, gallery, gallery]);
  const [index, setIndex] = useState(0);
  const visibleCount = 3;

  const handleAddImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImages((prev) => [...prev, event.target.result]);
      };
      reader.readAsDataURL(file);
    }
  };

  const scrollLeft = () => {
    if (index > 0) setIndex(index - 1);
  };

  const scrollRight = () => {
    if (index < images.length - visibleCount) setIndex(index + 1);
  };

  return (
    <div className="bg-[#363C43] rounded-2xl shadow-inner shadow-black/50 p-4 w-[720px] h-[330px] flex gap-4 relative overflow-hidden">
      {/* Left Icon Buttons */}
      <div className="flex flex-col gap-[105px]">
        <button className="bg-[#363C43] rounded-2xl p-2 shadow-inner hover:scale-105 transition-transform">
          <img src={question} alt="question" className="w-[24px] h-[24px]" />
        </button>
        <button className="bg-[#363C43] rounded-2xl p-2 shadow-inner hover:scale-105 transition-transform">
          <img src={blocks} alt="blocks" className="w-[24px] h-[31px]" />
        </button>
      </div>

      {/* Right Content Section */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <span className="bg-[#171717] text-[20px] rounded-2xl text-white font-poppins font-medium w-[149px] h-[62px] flex items-center justify-center">
            Gallery
          </span>

          <div className="flex items-center gap-5">
            {/* Hidden File Input */}
            <label
              htmlFor="addImageInput"
              className="flex items-center justify-center gap-2 w-[149px] h-[50px]
              bg-[#363C43] text-white font-poppins font-medium text-[16px]
              rounded-full shadow-[inset_0px_4px_8px_#00000040]
              hover:bg-[#2B2B2B] transition-all duration-300 cursor-pointer"
            >
              <Plus size={20} strokeWidth={2.5} />
              ADD IMAGE
            </label>
            <input
              type="file"
              accept="image/*"
              id="addImageInput"
              onChange={handleAddImage}
              className="hidden"
            />

            {/* Navigation Buttons */}
            <button
              onClick={scrollLeft}
              className="w-[45px] h-[45px] rounded-full flex items-center justify-center bg-[#202122]
              shadow-[4px_5px_30px_5px_#101213,_-5px_-3px_30px_-10px_#96BEE7]
              hover:scale-105 transition-transform cursor-pointer"
            >
              <ArrowLeft
                size={24}
                strokeWidth={2.5}
                className="text-[#6F787C]"
              />
            </button>

            <button
              onClick={scrollRight}
              className="w-[45px] h-[45px] rounded-full flex items-center justify-center bg-[#202122]
              shadow-[4px_5px_30px_5px_#101213,_-5px_-3px_30px_-10px_#96BEE7]
              hover:scale-105 transition-transform cursor-pointer"
            >
              <ArrowRight
                size={24}
                strokeWidth={2.5}
                className="text-[#6F787C]"
              />
            </button>
          </div>
        </div>

        {/* Carousel Section */}
        <div className="relative w-full h-[200px] mt-2 overflow-visible">
          <div
            className="flex gap-4 transition-transform duration-500 ease-in-out relative z-10"
            style={{
              transform: `translateX(-${index * (190 + 16)}px)`,
            }}
          >
            {images.map((src, idx) => (
              <div
                key={idx}
                className="relative w-[190px] h-[179px] flex-shrink-0 rounded-2xl group overflow-visible"
              >
                <div
                  className="absolute inset-0 rounded-2xl overflow-visible
                     flex items-center justify-center
                     transition-transform duration-500 ease-out
                     group-hover:z-20 group-hover:scale-110 group-hover:-translate-y-3"
                >
                  <img
                    src={src}
                    alt={`gallery-${idx}`}
                    className="w-full h-full object-cover rounded-2xl
                       filter grayscale transition-all duration-500 ease-out
                       group-hover:grayscale-0 group-hover:shadow-[0_15px_30px_rgba(0,0,0,0.5)]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
