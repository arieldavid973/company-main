import { motion } from "motion/react";
import { useLanguage } from "../contexts/LanguageContext";
import { Award, Target, Eye, Heart, Shield, FileCheck, Users, Globe2 } from "lucide-react";
import { Card, CardContent } from "../components/ui/card";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export function About() {
  const { language } = useLanguage();

  const timeline = [
    {
      year: "1978",
      title: language === "id" ? "Berdirinya Perusahaan" : "Company Founded",
      description: language === "id" ? "PT Inasentra Unisatya didirikan di Jakarta" : "PT Inasentra Unisatya established in Jakarta",
    },
    {
      year: "1985",
      title: language === "id" ? "Ekspansi Pabrik" : "Factory Expansion",
      description: language === "id" ? "Penambahan lini produksi dan kapasitas" : "Added production lines and capacity",
    },
    {
      year: "1995",
      title: language === "id" ? "Sertifikasi Halal" : "Halal Certification",
      description: language === "id" ? "Mendapatkan sertifikasi Halal pertama" : "Received first Halal certification",
    },
    {
      year: "2005",
      title: language === "id" ? "Ekspor Internasional" : "International Export",
      description: language === "id" ? "Mulai ekspor ke pasar Asia Tenggara" : "Started exporting to Southeast Asian market",
    },
    {
      year: "2015",
      title: language === "id" ? "Sertifikasi ISO" : "ISO Certification",
      description: language === "id" ? "Meraih sertifikasi ISO 9001 & HACCP" : "Achieved ISO 9001 & HACCP certification",
    },
    {
      year: "2020",
      title: language === "id" ? "Fasilitas Modern" : "Modern Facility",
      description: language === "id" ? "Renovasi total dengan teknologi terkini" : "Complete renovation with latest technology",
    },
    {
      year: "2026",
      title: language === "id" ? "Ekspansi Global" : "Global Expansion",
      description: language === "id" ? "Ekspor ke 50+ negara di seluruh dunia" : "Export to 50+ countries worldwide",
    },
  ];

  const values = [
    {
      icon: Shield,
      title: language === "id" ? "Kualitas" : "Quality",
      description: language === "id" ? "Komitmen terhadap standar kualitas tertinggi dalam setiap produk" : "Commitment to highest quality standards in every product",
    },
    {
      icon: Heart,
      title: language === "id" ? "Integritas" : "Integrity",
      description: language === "id" ? "Kejujuran dan transparansi dalam setiap aspek bisnis" : "Honesty and transparency in every business aspect",
    },
    {
      icon: Users,
      title: language === "id" ? "Kolaborasi" : "Collaboration",
      description: language === "id" ? "Kemitraan yang saling menguntungkan dengan klien" : "Mutually beneficial partnerships with clients",
    },
    {
      icon: Globe2,
      title: language === "id" ? "Inovasi" : "Innovation",
      description: language === "id" ? "Terus berinovasi untuk memenuhi kebutuhan pasar" : "Continuous innovation to meet market needs",
    },
  ];

  const certificates = [
    {
      name: "ISO 9001:2015",
      icon: FileCheck,
      description: language === "id" ? "Sistem Manajemen Mutu" : "Quality Management System",
    },
    {
      name: "ISO 22000:2018",
      icon: FileCheck,
      description: language === "id" ? "Keamanan Pangan" : "Food Safety",
    },
    {
      name: "HACCP",
      icon: FileCheck,
      description: language === "id" ? "Analisis Bahaya & Titik Kontrol Kritis" : "Hazard Analysis & Critical Control Points",
    },
    {
      name: language === "id" ? "Halal MUI" : "Halal MUI",
      icon: FileCheck,
      description: language === "id" ? "Sertifikasi Halal Indonesia" : "Indonesian Halal Certification",
    },
    {
      name: "GMP",
      icon: FileCheck,
      description: language === "id" ? "Cara Produksi yang Baik" : "Good Manufacturing Practice",
    },
    {
      name: "BPOM",
      icon: FileCheck,
      description: language === "id" ? "Izin Edar Produk" : "Product Distribution License",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1765054965092-48e2b2157374?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwZmFjdG9yeSUyMGJ1aWxkaW5nJTIwZXh0ZXJpb3J8ZW58MXx8fHwxNzc1NTQzMzIzfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Factory"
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
              {language === "id" ? "Tentang Kami" : "About Us"}
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              {language === "id"
                ? "Perjalanan 48 tahun menjadi produsen permen terpercaya di Indonesia"
                : "A 48-year journey to become a trusted candy manufacturer in Indonesia"}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeInUp}>
              <h2 className="text-4xl font-bold mb-6">
                {language === "id" ? "PT Inasentra Unisatya" : "PT Inasentra Unisatya"}
              </h2>
              <p className="text-lg text-gray-600 mb-4">
                {language === "id"
                  ? "Sejak didirikan pada tahun 1978, PT Inasentra Unisatya telah menjadi salah satu produsen permen dan confectionery terkemuka di Indonesia. Dengan pengalaman lebih dari empat dekade, kami memahami setiap aspek dalam produksi permen berkualitas tinggi."
                  : "Since its establishment in 1978, PT Inasentra Unisatya has become one of the leading candy and confectionery manufacturers in Indonesia. With over four decades of experience, we understand every aspect of high-quality candy production."}
              </p>
              <p className="text-lg text-gray-600 mb-4">
                {language === "id"
                  ? "Kami dilengkapi dengan fasilitas produksi modern dan tim profesional yang berpengalaman, siap membantu klien dari seluruh dunia untuk mengembangkan produk permen yang sukses di pasar."
                  : "We are equipped with modern production facilities and experienced professional teams, ready to help clients from around the world develop successful candy products in the market."}
              </p>
              <p className="text-lg text-gray-600">
                {language === "id"
                  ? "Komitmen kami terhadap kualitas, inovasi, dan kepuasan pelanggan telah membuat kami dipercaya oleh berbagai brand global untuk memproduksi produk mereka."
                  : "Our commitment to quality, innovation, and customer satisfaction has earned us the trust of various global brands to manufacture their products."}
              </p>
            </motion.div>
            <motion.div {...fadeInUp} transition={{ delay: 0.2 }}>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjYW5keSUyMGZhY3RvcnklMjBwcm9kdWN0aW9uJTIwbGluZXxlbnwxfHx8fDE3NzU2MzY0NDJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Production Line"
                className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-orange-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div {...fadeInUp}>
              <Card className="p-8 h-full">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-500 to-orange-400 flex items-center justify-center mb-6">
                  <Eye className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-bold mb-4">
                  {language === "id" ? "Visi" : "Vision"}
                </h3>
                <p className="text-lg text-gray-600">
                  {language === "id"
                    ? "Menjadi produsen permen dan confectionery kelas dunia yang diakui secara global untuk kualitas, inovasi, dan keberlanjutan."
                    : "To become a world-class candy and confectionery manufacturer globally recognized for quality, innovation, and sustainability."}
                </p>
              </Card>
            </motion.div>

            <motion.div {...fadeInUp} transition={{ delay: 0.2 }}>
              <Card className="p-8 h-full">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-500 to-orange-400 flex items-center justify-center mb-6">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-bold mb-4">
                  {language === "id" ? "Misi" : "Mission"}
                </h3>
                <ul className="space-y-3 text-lg text-gray-600">
                  <li className="flex items-start">
                    <Award className="w-5 h-5 text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>
                      {language === "id"
                        ? "Memproduksi permen berkualitas tinggi dengan standar internasional"
                        : "Produce high-quality candies with international standards"}
                    </span>
                  </li>
                  <li className="flex items-start">
                    <Award className="w-5 h-5 text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>
                      {language === "id"
                        ? "Memberikan layanan OEM dan private label terbaik"
                        : "Provide the best OEM and private label services"}
                    </span>
                  </li>
                  <li className="flex items-start">
                    <Award className="w-5 h-5 text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>
                      {language === "id"
                        ? "Terus berinovasi dalam pengembangan produk"
                        : "Continuously innovate in product development"}
                    </span>
                  </li>
                </ul>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              {language === "id" ? "Sejarah Perusahaan" : "Company History"}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {language === "id"
                ? "Perjalanan kami dari tahun 1978 hingga menjadi produsen terpercaya saat ini"
                : "Our journey from 1978 to becoming a trusted manufacturer today"}
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                {...fadeInUp}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="relative pl-8 pb-12 border-l-4 border-green-500 last:pb-0"
              >
                <div className="absolute left-0 top-0 w-8 h-8 -ml-4 bg-gradient-to-br from-green-500 to-orange-400 rounded-full flex items-center justify-center">
                  <div className="w-4 h-4 bg-white rounded-full" />
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg ml-4">
                  <div className="text-3xl font-bold text-green-500 mb-2">{item.year}</div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Values */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              {language === "id" ? "Nilai-Nilai Perusahaan" : "Company Values"}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {language === "id"
                ? "Prinsip-prinsip yang menjadi fondasi dalam setiap keputusan dan tindakan kami"
                : "Principles that become the foundation of our every decision and action"}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                {...fadeInUp}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <Card className="p-6 text-center h-full hover:shadow-xl transition-shadow duration-300">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-500 to-orange-400 flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificates */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              {language === "id" ? "Sertifikasi & Penghargaan" : "Certifications & Awards"}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {language === "id"
                ? "Komitmen kami terhadap kualitas dan standar internasional"
                : "Our commitment to quality and international standards"}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {certificates.map((cert, index) => (
              <motion.div
                key={index}
                {...fadeInUp}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <Card className="p-6 hover:shadow-xl transition-shadow duration-300">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                      <cert.icon className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold mb-2">{cert.name}</h3>
                      <p className="text-gray-600 text-sm">{cert.description}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Factory Photos */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              {language === "id" ? "Fasilitas Kami" : "Our Facilities"}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {language === "id"
                ? "Pabrik modern dengan teknologi produksi terkini"
                : "Modern factory with latest production technology"}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <motion.div {...fadeInUp}>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjYW5keSUyMGZhY3RvcnklMjBwcm9kdWN0aW9uJTIwbGluZXxlbnwxfHx8fDE3NzU2MzY0NDJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Production Line"
                className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
              />
            </motion.div>
            <motion.div {...fadeInUp} transition={{ delay: 0.1 }}>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1700727448575-6f1680cd7d75?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxxdWFsaXR5JTIwY29udHJvbCUyMGxhYm9yYXRvcnl8ZW58MXx8fHwxNzc1NjM1MzgyfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Quality Control Lab"
                className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
              />
            </motion.div>
            <motion.div {...fadeInUp} transition={{ delay: 0.2 }}>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1765054965092-48e2b2157374?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwZmFjdG9yeSUyMGJ1aWxkaW5nJTIwZXh0ZXJpb3J8ZW58MXx8fHwxNzc1NTQzMzIzfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Factory Building"
                className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
