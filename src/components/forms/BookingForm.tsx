import { experiencesList } from "@/app/experiences-at-naad/components/experiencespagedata";

const BookingForm = () => {
  return (
    <div className="bg-white/30 md:p-8 max-md:px-4 max-md:py-4 rounded-xl border border-gray-200">
      <h3 className="text-xl font-semibold mb-6 text-primary">
        Booking Inquiry
      </h3>

      <form className="space-y-5">
        {/* Full Name */}
        <div>
          <label className="text-xs text-dark uppercase">Full Name</label>
          <input
            type="text"
            placeholder="John Doe"
            className="w-full mt-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        {/* Contact + Email */}
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-dark uppercase">
              Contact Number
            </label>
            <input
              type="text"
              placeholder="+91 - 9999999999"
              className="w-full mt-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div>
            <label className="text-xs text-dark uppercase">Email</label>
            <input
              type="email"
              placeholder="doe@gmail.com"
              className="w-full mt-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>

        {/* Dates */}
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-dark uppercase">Check-in Date</label>
            <input
              type="date"
              className="w-full mt-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div>
            <label className="text-xs text-dark uppercase">
              Check-out Date
            </label>
            <input
              type="date"
              className="w-full mt-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>

        {/* Program */}
        <div>
          <label className="text-xs text-dark uppercase">Program</label>
          <select className="w-full mt-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-1 focus:ring-primary">
           
            {experiencesList.map((experience) => (
              <option key={experience.name}>{experience.name}</option>
            ))}
          </select>
        </div>

        {/* Guests */}
        <div>
          <label className="text-xs text-dark uppercase">No of Guests</label>
          <select className="w-full mt-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-1 focus:ring-primary">
            <option>1</option>
            <option>2</option>
            <option>3</option>
          </select>
        </div>

        {/* Health Issue */}
        <div>
          <label className="text-xs text-dark uppercase">
            Any Health Issue?
          </label>
          <textarea
            rows={3}
            className="w-full mt-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        {/* Extra Info */}
        <div>
          <label className="text-xs text-dark uppercase">
            Anything else we should know?
          </label>
          <textarea
            rows={3}
            className="w-full mt-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="bg-primary text-white px-8 py-3 rounded-full mt-4 hover:opacity-90 transition"
        >
          Send Inquiry
        </button>
      </form>
    </div>
  );
};

export default BookingForm;
