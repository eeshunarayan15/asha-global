import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ServiceCategories from "@/components/ServiceCategories";
import OurClients from "@/components/OurClients";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <ServiceCategories />
      <OurClients />
      
      {/* Additional content section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 shadow-lg">
              <h3 className="text-2xl font-bold mb-4 text-[#4A9FD8]">
                Our Mission
              </h3>
              <p className="text-gray-600">
                Providing quality recruitment services since 2001.
              </p>
            </div>
            
            <div className="bg-white p-8 shadow-lg">
              <h3 className="text-2xl font-bold mb-4 text-[#4A9FD8]">
                Our Vision
              </h3>
              <p className="text-gray-600">
                To be the most trusted recruitment partner globally.
              </p>
            </div>
            
            <div className="bg-white p-8 shadow-lg">
              <h3 className="text-2xl font-bold mb-4 text-[#4A9FD8]">
                Our Values
              </h3>
              <p className="text-gray-600">
                Integrity, excellence, and commitment to our clients.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
