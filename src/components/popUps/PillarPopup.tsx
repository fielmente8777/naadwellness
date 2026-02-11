"use client";
import { useWebContext } from "@/context-api/WebContext";
import { MdClose } from "react-icons/md";

const PillarPopup = () => {
  const { pillarPopupData, isOpenPillarPopup, setIsOpenPillarPopup } =
    useWebContext();
  return (
    <section
      className={`fixed max-lg:px-4 inset-0 flex backdrop-blur-xs items-center justify-center z-50 duration-300 ease-in-out transform transition-all ${isOpenPillarPopup ? "visible opacity-100 scale-100" : "invisible opacity-0 scale-95"}`}
    >
      <div className="relative max-w-4xl w-full mx-auto bg-white rounded-md p-8">
        <button
          onClick={() => setIsOpenPillarPopup(false)}
          className="absolute top-2 right-2 text-3xl font-bold text-primary"
        >
          <MdClose />
        </button>
        {pillarPopupData && (
          <div className="space-y-4">
            <h2 className="md:text-3xl text-2xl primary-font text-primary">
              {pillarPopupData.title}
            </h2>
            <p className="text-base text-dark">{pillarPopupData.description}</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default PillarPopup;
