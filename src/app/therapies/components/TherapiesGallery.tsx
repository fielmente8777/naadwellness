import Image from "next/image";

interface Therapy {
  title: string;
  description: string;
  image?: string;
}

interface Props {
  therapies: Therapy[];
}

export default function TherapiesGallery({ therapies }: Props) {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Grid */}
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {therapies.map((therapy, index) => (
            <div key={index} className="group">
              {/* Image */}
              <div className="relative w-full aspect-square overflow-hidden rounded-xl">
                <Image
                  src={therapy.image || "/therapies-page/therapy1.jpg"} // same image fallback
                  alt={therapy.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Title */}
              <h3 className="mt-4 text-[15px] font-medium text-[#3E2A26]">
                {therapy.title}
              </h3>

              {/* Description */}
              <p className="mt-1 text-sm text-gray-500 leading-relaxed">
                {therapy.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
