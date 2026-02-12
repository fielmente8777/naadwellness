import React from "react";

const BookingForm = () => {
  return (
    <div className="bg-white p-8 rounded-xl border border-gray-200">
      <h3 className="text-xl font-semibold mb-6 text-primary">
        Booking Inquiry
      </h3>

      <form className="space-y-5">
        {/* Full Name */}
        <div>
          <label className="text-xs text-gray-500 uppercase">Full Name</label>
          <input
            type="text"
            placeholder="John Doe"
            className="w-full mt-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        {/* Contact + Email */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-gray-500 uppercase">
              Contact Number
            </label>
            <input
              type="text"
              placeholder="+91 - 9999999999"
              className="w-full mt-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div>
            <label className="text-xs text-gray-500 uppercase">Email</label>
            <input
              type="email"
              placeholder="doe@gmail.com"
              className="w-full mt-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>

        {/* Dates */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-gray-500 uppercase">
              Check-in Date
            </label>
            <input
              type="date"
              className="w-full mt-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div>
            <label className="text-xs text-gray-500 uppercase">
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
          <label className="text-xs text-gray-500 uppercase">Program</label>
          <select className="w-full mt-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-1 focus:ring-primary">
            <option>ARTHRITIS MANAGEMENT</option>
            <option>Weight Management</option>
            <option>Stress Relief</option>
          </select>
        </div>

        {/* Guests */}
        <div>
          <label className="text-xs text-gray-500 uppercase">
            No of Guests
          </label>
          <select className="w-full mt-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-1 focus:ring-primary">
            <option>1</option>
            <option>2</option>
            <option>3</option>
          </select>
        </div>

        {/* Health Issue */}
        <div>
          <label className="text-xs text-gray-500 uppercase">
            Any Health Issue?
          </label>
          <textarea
            rows={3}
            className="w-full mt-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        {/* Extra Info */}
        <div>
          <label className="text-xs text-gray-500 uppercase">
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
