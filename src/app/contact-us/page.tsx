import { Container } from "@/components/sectionComponants";
import { SectionHeading } from "@/components/typography";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";

export default function ContactUsPage() {
  return (
    <main className="bg-background">
      <SectionHeading title="Contact Us" textCenter wrapperClassName="py-6" />

      <section className="relative py-16 bg-[#f5f3f1] overflow-hidden">
        {/* Background Watermark */}
        <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
          <div className="w-[600px] h-[600px] rounded-full border-[60px] border-primary" />
        </div>

        <Container className="relative grid md:grid-cols-2 gap-10">
          {/* LEFT SIDE - Contact Info */}
          <div className="bg-white p-8 rounded-xl border border-gray-200 space-y-6">
            {/* Phone */}
            <div className="flex gap-4 items-start">
              <div className="p-3 rounded-full bg-[#f3ebe7]">
                <FiPhone className="text-primary" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Contact number</p>
                <p className="font-medium">+91-124-6030400</p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="p-3 rounded-full bg-[#f3ebe7]">
                <FiPhone className="text-primary" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Contact number</p>
                <p className="font-medium">+91-8222959646</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex gap-4 items-start">
              <div className="p-3 rounded-full bg-[#f3ebe7]">
                <FiMail className="text-primary" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-medium">namaste@naadwellness.com</p>
              </div>
            </div>

            {/* Address */}
            <div className="flex gap-4 items-start">
              <div className="p-3 rounded-full bg-[#f3ebe7]">
                <FiMapPin className="text-primary" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Address</p>
                <p className="font-medium leading-relaxed">
                  Naad Marg, Ansal Sushant City, Sector 62, Kundli, Delhi NCR
                  131028, India
                </p>
                <button className="mt-3 text-primary text-sm underline">
                  Show on Maps
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE - Booking Form */}
          <div className="bg-white p-8 rounded-xl border border-gray-200">
            <h3 className="text-xl font-semibold mb-6 text-primary">
              Booking Inquiry
            </h3>

            <form className="space-y-5">
              {/* Full Name */}
              <div>
                <label className="text-xs text-gray-500 uppercase">
                  Full Name
                </label>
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
                  <label className="text-xs text-gray-500 uppercase">
                    Email
                  </label>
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
                <label className="text-xs text-gray-500 uppercase">
                  Program
                </label>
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
        </Container>
      </section>
    </main>
  );
}
