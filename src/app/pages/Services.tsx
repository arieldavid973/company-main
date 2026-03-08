import { motion } from "motion/react";
import { useLanguage } from "../contexts/LanguageContext";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Link } from "react-router";
import {
  ArrowRight,
  Beaker,
  Package,
  Factory,
  Truck,
  CheckCircle,
  FileText,
  Users,
  Settings,
} from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export function Services() {
  const { language } = useLanguage();

  const services = [
    {
      icon: Beaker,
      title: language === "id" ? "Formulasi Khusus" : "Custom Formulation",
      description:
        language === "id"
          ? "Tim R&D kami siap mengembangkan formula permen sesuai spesifikasi Anda, mulai dari rasa, warna, tekstur, hingga kandungan nutrisi."
          : "Our R&D team is ready to develop candy formulas according to your specifications, from taste, color, texture, to nutritional content.",
      image: "https://images.unsplash.com/photo-1700727448575-6f1680cd7d75?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxxdWFsaXR5JTIwY29udHJvbCUyMGxhYm9yYXRvcnl8ZW58MXx8fHwxNzc1NjM1MzgyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      features: [
        language === "id" ? "Pengembangan rasa custom" : "Custom flavor development",
        language === "id" ? "Formulasi dengan bahan alami" : "Natural ingredient formulation",
        language === "id" ? "Vitamin & mineral fortification" : "Vitamin & mineral fortification",
        language === "id" ? "Sugar-free & low-calorie options" : "Sugar-free & low-calorie options",
      ],
    },
    {
      icon: Package,
      title: language === "id" ? "Branding & Packaging" : "Branding & Packaging",
      description:
        language === "id"
          ? "Layanan desain dan produksi kemasan yang menarik dan sesuai dengan identitas brand Anda, dari konsep hingga produksi massal."
          : "Attractive packaging design and production services that match your brand identity, from concept to mass production.",
      image: "https://images.unsplash.com/photo-1766997245402-e28a6021ff91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMGhhcmQlMjBjYW5keSUyMGFzc29ydG1lbnR8ZW58MXx8fHwxNzc1NjM1MzgwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      features: [
        language === "id" ? "Desain kemasan profesional" : "Professional packaging design",
        language === "id" ? "Berbagai pilihan material" : "Various material options",
        language === "id" ? "Private label ready" : "Private label ready",
        language === "id" ? "MOQ fleksibel" : "Flexible MOQ",
      ],
    },
    {
      icon: Factory,
      title: language === "id" ? "Produksi Massal" : "Mass Production",
      description:
        language === "id"
          ? "Fasilitas produksi modern dengan kapasitas besar dan standar internasional untuk memenuhi kebutuhan pasar global Anda."
          : "Modern production facilities with large capacity and international standards to meet your global market needs.",
      image: "https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjYW5keSUyMGZhY3RvcnklMjBwcm9kdWN0aW9uJTIwbGluZXxlbnwxfHx8fDE3NzU2MzY0NDJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      features: [
        language === "id" ? "Kapasitas 10,000+ ton/tahun" : "Capacity 10,000+ tons/year",
        language === "id" ? "Quality control ketat" : "Strict quality control",
        language === "id" ? "Sertifikasi internasional" : "International certification",
        language === "id" ? "Lead time kompetitif" : "Competitive lead time",
      ],
    },
    {
      icon: Truck,
      title: language === "id" ? "Logistik & Distribusi" : "Logistics & Distribution",
      description:
        language === "id"
          ? "Sistem logistik terintegrasi untuk memastikan produk sampai tepat waktu ke seluruh dunia dengan kondisi optimal."
          : "Integrated logistics system to ensure products arrive on time worldwide in optimal condition.",
      image: "https://images.unsplash.com/photo-1765054965092-48e2b2157374?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwZmFjdG9yeSUyMGJ1aWxkaW5nJTIwZXh0ZXJpb3J8ZW58MXx8fHwxNzc1NTQzMzIzfDA&ixlib=rb-4.1.0&q=80&w=1080",
      features: [
        language === "id" ? "Pengiriman global" : "Global shipping",
        language === "id" ? "Packaging export standard" : "Export standard packaging",
        language === "id" ? "Dokumentasi lengkap" : "Complete documentation",
        language === "id" ? "Tracking system" : "Tracking system",
      ],
    },
  ];

  const workflow = [
    {
      step: 1,
      icon: Users,
      title: language === "id" ? "Konsultasi Awal" : "Initial Consultation",
      description:
        language === "id"
          ? "Diskusi mendalam tentang kebutuhan produk, target pasar, dan spesifikasi yang diinginkan."
          : "In-depth discussion about product needs, target market, and desired specifications.",
    },
    {
      step: 2,
      icon: Beaker,
      title: language === "id" ? "Pengembangan & Sampling" : "Development & Sampling",
      description:
        language === "id"
          ? "Tim R&D membuat formula dan sample produk untuk evaluasi dan persetujuan."
          : "R&D team creates formula and product samples for evaluation and approval.",
    },
    {
      step: 3,
      icon: FileText,
      title: language === "id" ? "Finalisasi & Kontrak" : "Finalization & Contract",
      description:
        language === "id"
          ? "Persetujuan final formula, desain kemasan, dan penandatanganan kontrak produksi."
          : "Final approval of formula, packaging design, and production contract signing.",
    },
    {
      step: 4,
      icon: Settings,
      title: language === "id" ? "Produksi" : "Production",
      description:
        language === "id"
          ? "Produksi massal dengan quality control ketat di setiap tahap proses."
          : "Mass production with strict quality control at every stage of the process.",
    },
    {
      step: 5,
      icon: CheckCircle,
      title: language === "id" ? "Quality Assurance" : "Quality Assurance",
      description:
        language === "id"
          ? "Inspeksi final dan testing untuk memastikan produk sesuai standar."
          : "Final inspection and testing to ensure products meet standards.",
    },
    {
      step: 6,
      icon: Truck,
      title: language === "id" ? "Pengiriman" : "Delivery",
      description:
        language === "id"
          ? "Packaging dan pengiriman produk ke lokasi yang ditentukan tepat waktu."
          : "Packaging and delivery of products to designated location on time.",
    },
  ];

  const benefits = [
    {
      title: language === "id" ? "Pengalaman 40+ Tahun" : "40+ Years Experience",
      description:
        language === "id"
          ? "Keahlian mendalam dalam industri manufaktur permen"
          : "Deep expertise in candy manufacturing industry",
    },
    {
      title: language === "id" ? "Sertifikasi Lengkap" : "Complete Certifications",
      description:
        language === "id"
          ? "ISO, Halal, HACCP, GMP - memenuhi standar global"
          : "ISO, Halal, HACCP, GMP - meeting global standards",
    },
    {
      title: language === "id" ? "Kapasitas Besar" : "Large Capacity",
      description:
        language === "id"
          ? "Mampu menangani order dalam jumlah besar"
          : "Capable of handling large volume orders",
    },
    {
      title: language === "id" ? "Fleksibel & Responsif" : "Flexible & Responsive",
      description:
        language === "id"
          ? "Menyesuaikan dengan kebutuhan dan timeline Anda"
          : "Adapting to your needs and timeline",
    },
    {
      title: language === "id" ? "Competitive Pricing" : "Competitive Pricing",
      description:
        language === "id"
          ? "Harga kompetitif tanpa mengorbankan kualitas"
          : "Competitive pricing without compromising quality",
    },
    {
      title: language === "id" ? "Support Penuh" : "Full Support",
      description:
        language === "id"
          ? "Dukungan dari konsultasi hingga after-sales"
          : "Support from consultation to after-sales",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjYW5keSUyMGZhY3RvcnklMjBwcm9kdWN0aW9uJTIwbGluZXxlbnwxfHx8fDE3NzU2MzY0NDJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Services"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
        </div>

        <div className="container mx-auto px-4 z-10 text-white text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              {language === "id" ? "Layanan OEM & Maklon" : "OEM & Contract Manufacturing Services"}
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              {language === "id"
                ? "Solusi lengkap dari formulasi hingga produksi untuk brand permen Anda"
                : "Complete solution from formulation to production for your candy brand"}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              {language === "id" ? "Layanan Kami" : "Our Services"}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {language === "id"
                ? "Kami menyediakan solusi end-to-end untuk kebutuhan manufaktur permen Anda"
                : "We provide end-to-end solutions for your candy manufacturing needs"}
            </p>
          </motion.div>

          <div className="space-y-20">
            {services.map((service, index) => (
              <motion.div
                key={index}
                {...fadeInUp}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <div
                  className={`grid md:grid-cols-2 gap-12 items-center ${
                    index % 2 === 1 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  <div className={index % 2 === 1 ? "md:order-2" : ""}>
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-500 to-orange-400 flex items-center justify-center mb-6">
                      <service.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-3xl font-bold mb-4">{service.title}</h3>
                    <p className="text-lg text-gray-600 mb-6">{service.description}</p>
                    <ul className="space-y-3">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className={index % 2 === 1 ? "md:order-1" : ""}>
                    <ImageWithFallback
                      src={service.image}
                      alt={service.title}
                      className="rounded-2xl shadow-2xl w-full h-[400px] object-cover"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-orange-50">
        <div className="container mx-auto px-4">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              {language === "id" ? "Alur Kerja Sama" : "Collaboration Workflow"}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {language === "id"
                ? "Proses yang terstruktur dan transparan untuk memastikan kesuksesan produk Anda"
                : "Structured and transparent process to ensure the success of your product"}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {workflow.map((step, index) => (
              <motion.div
                key={index}
                {...fadeInUp}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <Card className="p-6 h-full hover:shadow-xl transition-shadow duration-300">
                  <div className="flex items-start space-x-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-orange-400 flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold">{step.step}</span>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                      <step.icon className="w-6 h-6 text-green-600" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              {language === "id" ? "Mengapa Memilih Kami" : "Why Choose Us"}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {language === "id"
                ? "Keunggulan yang membuat kami menjadi partner OEM terpercaya"
                : "Advantages that make us a trusted OEM partner"}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                {...fadeInUp}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <Card className="p-6 h-full hover:shadow-xl transition-shadow duration-300">
                  <CheckCircle className="w-10 h-10 text-green-500 mb-4" />
                  <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-500 to-orange-400">
        <div className="container mx-auto px-4">
          <motion.div {...fadeInUp} className="text-center text-white max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              {language === "id" ? "Mulai Project Anda Hari Ini" : "Start Your Project Today"}
            </h2>
            <p className="text-xl mb-8">
              {language === "id"
                ? "Hubungi kami untuk konsultasi gratis dan dapatkan penawaran terbaik untuk kebutuhan manufaktur permen Anda."
                : "Contact us for a free consultation and get the best offer for your candy manufacturing needs."}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="bg-white text-green-600 hover:bg-gray-100 text-lg px-8 py-6">
                  {language === "id" ? "Hubungi Kami" : "Contact Us"}
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/products">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white/10 text-lg px-8 py-6"
                >
                  {language === "id" ? "Lihat Produk" : "View Products"}
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
