interface AccordionProps {
  question: string;
  answer: string;
}

const Accordion: React.FC<AccordionProps> = ({ question, answer }) => {
  return (
    <div className="group border-b border-[#EBE3E0] py-4 cursor-pointer">
      <div className="flex justify-between items-center">
        <h3 className="text-dark text-base">{question}</h3>
        <DropDownIcon className="transition-transform duration-300 group-hover:rotate-180" />
      </div>

      {/* Height animation wrapper */}
      <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500 ease-in-out">
        <div className="overflow-hidden">
          <p
            className="mt-3 text-[#757575] text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            dangerouslySetInnerHTML={{ __html: answer }}
          />
        </div>
      </div>
    </div>
  );
};

export default Accordion;

export const DropDownIcon = ({ ...props }) => (
  <svg
    width={11}
    height={12}
    viewBox="0 0 11 12"
    fill="none"
    {...props}
    xmlns="http://www.w3.org/2000/svg"
  >
    <g clipPath="url(#clip0_146_1059)">
      <path
        d="M5.64773 3.05927L10.2026 7.61418C10.4223 7.83386 10.4223 8.19002 10.2026 8.40968L9.67139 8.94094C9.45209 9.16024 9.09666 9.16066 8.87684 8.94187L5.24998 5.33203L1.62314 8.9419C1.40332 9.16068 1.04789 9.16026 0.828586 8.94096L0.297328 8.4097C0.0776484 8.19002 0.0776484 7.83386 0.297328 7.61421L4.85224 3.05929C5.0719 2.83961 5.42805 2.83961 5.64773 3.05927Z"
        fill="#AF8D83"
      />
    </g>
    <defs>
      <clipPath id="clip0_146_1059">
        <rect width="10.5" height={12} fill="white" />
      </clipPath>
    </defs>
  </svg>
);
