"use client";
import { useWebContext } from "@/context-api/WebContext";
import { MdClose } from "react-icons/md";
import BookingForm from "../forms/BookingForm";

const PopUpForm = () => {
  const { isOpenPopUpForm, setIsOpenPopUpForm } = useWebContext();
  return (
    <section
      className={`fixed max-lg:px-4 inset-0 flex backdrop-blur-xs items-center justify-center z-50 duration-700 ease-in-out transform transition-all ${isOpenPopUpForm ? "visible opacity-100 scale-100" : "invisible opacity-0 scale-95"}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          setIsOpenPopUpForm(false);
        }
      }}
    >
      <div className="relative max-w-2xl text-center w-full mx-auto bg-white rounded-md md:px-6 py-16 h-[98%] overflow-y-auto">
        <button
          onClick={() => setIsOpenPopUpForm(false)}
          className="absolute top-2 right-2 text-3xl font-bold text-primary"
        >
          <MdClose />
        </button>
        <BookingForm />
      </div>
    </section>
  );
};

export default PopUpForm;
