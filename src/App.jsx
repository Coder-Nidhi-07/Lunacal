// import LeftBox from "./components/LeftBox";
import InfoWidget from "./components/InfoWidget";
import GalleryWidget from "./components/GalleryWidget";
import underline from "./assets/underline.png";

export default function App() {
  return (
    <div className="min-h-screen bg-[#1e1f24] text-white flex justify-center items-start gap-10 p-10">
      {/* Left Empty Section */}
      <div className="hidden md:flex w-[700px] lg:w-[836px] h-[689px] bg-[#3b3b3b] rounded-2xl opacity-50"></div>

      {/* Right Widgets Section */}
      <div className="flex flex-col gap-10 w-[720px]">
        <div className="flex flex-col items-center">
          {/* Info Widget */}
          <InfoWidget />

          {/* Subtle Horizontal Line */}
          
            <img src={underline} alt="" className="w-[612px] mt-5 mb-[-25px]" />
        
        </div>

        <div className="flex flex-col items-center">
          {/* Info Widget */}
          <GalleryWidget />

          {/* Subtle Horizontal Line */}
          
            <img src={underline} alt="" className="w-[612px] mt-5" />
        
        </div>
      </div>
    </div>
  );
}
