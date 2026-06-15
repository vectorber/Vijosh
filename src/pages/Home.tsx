import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div>
      <Navbar />

      {/* HERO */}
      <section className="text-center py-24 px-6">
        <h1 className="text-5xl font-bold">
          Vijosh Tech Consults
        </h1>

        <p className="mt-3 text-gray-500">
          Innovate. Automate. Elevate.
        </p>

        <p className="mt-6 max-w-2xl mx-auto text-gray-600">
          We deliver enterprise-grade IT solutions, software development,
          cybersecurity, cloud infrastructure, and digital transformation systems.
        </p>

        <div className="mt-8 flex gap-4 justify-center flex-wrap">
          <button className="btn-primary">
            Explore Solutions
          </button>

          <button className="btn-secondary">
            Request Consultation
          </button>
        </div>
      </section>

      {/* SERVICES */}
      <section className="grid md:grid-cols-3 gap-6 px-10 py-16">
        {[
          "IT Infrastructure",
          "Software Development",
          "Cybersecurity",
          "Cloud Solutions",
          "Data Analytics",
          "Digital Transformation"
        ].map((item) => (
          <div key={item} className="glass p-6 rounded-2xl">
            <h3 className="font-semibold">{item}</h3>
            <p className="text-sm text-gray-500 mt-2">
              Enterprise-grade solutions for modern businesses.
            </p>
          </div>
        ))}
      </section>

      <Footer />
    </div>
  );
}
