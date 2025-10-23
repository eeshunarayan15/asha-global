import Link from "next/link";

interface ServiceCategory {
  title: string;
  description: string;
  image: string;
  link: string;
}

export default function ServiceCategories() {
  const categories: ServiceCategory[] = [
    {
      title: "Skilled Workers",
      description: "Some of the Skilled Jobs are listed as here;...",
      image: "/images/skilled-workers.jpg",
      link: "/services/skilled-workers",
    },
    {
      title: "Semiskilled Workers",
      description: "Some of the Semiskilled Jobs are listed as here;...",
      image: "/images/semiskilled-workers.jpg",
      link: "/services/semiskilled-workers",
    },
    {
      title: "Unskilled Workers",
      description: "Some of the Unskilled Jobs are listed as here;...",
      image: "/images/unskilled-workers.jpg",
      link: "/services/unskilled-workers",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1e5a8e] mb-4">
            Our Service Categories
          </h2>
          <div className="flex justify-center gap-1 mb-6">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-[#4A9FD8] text-xl">
                ★
              </span>
            ))}
          </div>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Asha International provides various job categories candidates from
            nepal to different parts countries in abroad.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category: ServiceCategory, index: number) => (
            <div
              key={index}
              className="bg-white shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group"
            >
              {/* Image Container with Blue Sidebar */}
              <div className="relative h-64 overflow-hidden">
                {/* Blue Sidebar */}
                <div className="absolute left-0 top-0 bottom-0 w-16 bg-[#1e5a8e] z-10"></div>

                {/* Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundImage: `url(${category.image})` }}
                >
                  <div className="absolute inset-0 bg-black bg-opacity-20"></div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-[#1e5a8e] mb-3">
                  {category.title}
                </h3>
                <p className="text-gray-600 mb-4">{category.description}</p>
                <Link
                  href={category.link}
                  className="inline-block text-[#4A9FD8] hover:text-[#1e5a8e] font-medium transition-colors"
                >
                  Learn More →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
