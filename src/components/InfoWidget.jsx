import { useState } from "react";
import question from "../assets/question.png";
import blocks from "../assets/blocks.png";
import "../styles/scrollbar.css";

export default function InfoWidget() {
  const [activeTab, setActiveTab] = useState("About Me");

  return (
    <>
    <div className="bg-[#363C43] rounded-2xl shadow-inner shadow-black/50 p-4 w-[720px] h-[316px] flex gap-4">
      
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
      <div className="flex-1 flex flex-col">
        
        {/* Tabs */}
        <div className="flex justify-center mb-3">
          <div className="flex bg-[#171717] rounded-[23px] px-2 py-2 w-[614px] h-[62px] shadow-[inset_0px_4.96px_12.4px_2.48px_#00000040]">
            {["About Me", "Experiences", "Recommended"].map((tab) => (
              <button
                key={tab}
                className={`font-poppins cursor-pointer px-4 py-1 w-[190px] h-[49px] text-[18px] rounded-[16px] font-medium transition-all duration-300 ${
                  activeTab === tab
                    ? "bg-[#2B2B2B] text-white shadow-md"
                    : "text-gray-400 hover:text-white"
                }`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Text Area */}
        <div className="scrollbar-custom flex-1 bg-[#363C43] rounded-2xl p-3 w-[611px] h-[175px] text-[#969696] overflow-y-auto text-[20px] leading-relaxed">
          {activeTab === "About Me" && (
            <p>
              Hello! I’m Dave, your sales rep here from Salesforce. I’ve been working at this awesome company for 3 years now.
              <br />
              <br />
              I was born and raised in Albany, NY & have been living in Santa Carla for the past 10 years with my wife Tiffany and my 4-year-old twin daughters — Emma and Ella. Both of them are just starting school, so my calendar is usually blocked between 9–10 AM. This is a...
            </p>
          )}

          {activeTab === "Experiences" && (
            <p>
              Hello! I’m Dave, your sales rep here from Salesforce. I’ve been working at this awesome company for 3 years now.
              <br />
              <br />
              I was born and raised in Albany, NY & have been living in Santa Carla for the past 10 years with my wife Tiffany and my 4-year-old twin daughters — Emma and Ella. Both of them are just starting school, so my calendar is usually blocked between 9–10 AM. This is a...
            </p>
          )}

          {activeTab === "Recommended" && (
            <p>
              Hello! I’m Dave, your sales rep here from Salesforce. I’ve been working at this awesome company for 3 years now.
              <br />
              <br />
              I was born and raised in Albany, NY & have been living in Santa Carla for the past 10 years with my wife Tiffany and my 4-year-old twin daughters — Emma and Ella. Both of them are just starting school, so my calendar is usually blocked between 9–10 AM. This is a...
            </p>
          )}
        </div>
      </div>
    </div>

    

    </>
  );
}
