"use client";
import { experiencesList } from "@/app/experiences-at-naad/components/experiencespagedata";
import { useBookingForm } from "@/hooks/useBookingForm";

const BookingForm = () => {
  const {
    formData,
    errors,
    handleChange,
    handleSubmit,
    isSubmitting,
    submitSuccess,
  } = useBookingForm({ createdFrom: "website", includeProgram: true });
  return (
    <div className="bg-white/30 md:p-8 max-md:px-4 max-md:py-4 rounded-xl border border-gray-200">
      <h3 className="text-xl font-semibold mb-6 text-primary">
        Booking Inquiry
      </h3>

      <form className="space-y-5" onSubmit={handleSubmit}>
        {/* Full Name */}
        <div>
          <label className="text-xs text-dark uppercase">Full Name</label>
          <input
            type="text"
            placeholder="John Doe"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            className="w-full mt-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-1 focus:ring-primary"
          />
          {errors.fullName && <p className="text-red-500">{errors.fullName}</p>}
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
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full mt-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-1 focus:ring-primary"
            />
            {errors.phone && <p className="text-red-500">{errors.phone}</p>}
          </div>

          <div>
            <label className="text-xs text-dark uppercase">Email</label>
            <input
              type="email"
              placeholder="doe@gmail.com"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full mt-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-1 focus:ring-primary"
            />
            {errors.email && <p className="text-red-500">{errors.email}</p>}
          </div>
        </div>

        {/* Dates */}
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-dark uppercase">Check-in Date</label>
            <input
              type="date"
              name="checkInDate"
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
          <select
            name="program"
            value={formData.program}
            onChange={handleChange}
            className="w-full mt-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-1 focus:ring-primary"
          >
            {experiencesList.map((experience) => (
              <option key={experience.name}>{experience.name}</option>
            ))}
          </select>
          {errors.program && <p className="text-red-500">{errors.program}</p>}
        </div>

        {/* Guests */}
        <div>
          <label className="text-xs text-dark uppercase">No of Guests</label>
          <select
            name="guests"
            value={formData.guests}
            onChange={handleChange}
            className="w-full mt-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option>1</option>
            <option>2</option>
            <option>3</option>
          </select>
          {errors.guests && <p className="text-red-500">{errors.guests}</p>}
        </div>

        {/* Health Issue */}
        <div>
          <label className="text-xs text-dark uppercase">
            Any Health Issue?
          </label>
          <textarea
            name="healthIssue"
            value={formData.healthIssue}
            onChange={handleChange}
            rows={3}
            className="w-full mt-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-1 focus:ring-primary"
          />
          {errors.healthIssue && (
            <p className="text-red-500">{errors.healthIssue}</p>
          )}
        </div>

        {/* Extra Info */}
        <div>
          <label className="text-xs text-dark uppercase">
            Anything else we should know?
          </label>
          <textarea
            name="extraInfo"
            value={formData.extraInfo}
            onChange={handleChange}
            rows={3}
            className="w-full mt-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-1 focus:ring-primary"
          />
          {errors.extraInfo && (
            <p className="text-red-500">{errors.extraInfo}</p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="bg-primary text-white px-8 py-3 rounded-full mt-4 hover:opacity-90 transition"
        >
          {isSubmitting ? (
            <span className="animate-spin w-4 h-4 aspect-square rounded-full border-2 border-white"></span>
          ) : submitSuccess ? (
            "Thank you"
          ) : (
            "Send Inquiry"
          )}
        </button>
      </form>
    </div>
  );
};

export default BookingForm;
