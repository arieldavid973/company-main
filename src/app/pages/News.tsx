import { motion } from "motion/react";
import { useLanguage } from "../contexts/LanguageContext";
import { Card, CardContent } from "../components/ui/card";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Calendar, ArrowRight, Tag } from "lucide-react";
import { Button } from "../components/ui/button";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export function News() {
  const { language } = useLanguage();

  const newsArticles = [
    {
      id: 1,
      title:
        language === "id"
          ? "PT Inasentra Unisatya Resmikan Ekspansi Pabrik Senilai 50 Miliar Rupiah"
          : "PT Inasentra Unisatya Inaugurates 50 Billion Rupiah Factory Expansion",
      date: "March 15, 2026",
      category: language === "id" ? "Berita Perusahaan" : "Company News",
      image: "https://images.unsplash.com/photo-1765054965092-48e2b2157374?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwZmFjdG9yeSUyMGJ1aWxkaW5nJTIwZXh0ZXJpb3J8ZW58MXx8fHwxNzc1NTQzMzIzfDA&ixlib=rb-4.1.0&q=80&w=1080",
      excerpt:
        language === "id"
          ? "Investasi besar untuk meningkatkan kapasitas produksi hingga 30% dan menambah 200 lapangan kerja baru. Fasilitas baru dilengkapi dengan teknologi produksi terkini dari Eropa."
          : "Major investment to increase production capacity by 30% and add 200 new jobs. New facility equipped with latest production technology from Europe.",
    },
    {
      id: 2,
      title:
        language === "id"
          ? "Raih Sertifikasi ISO 22000:2018 untuk Keamanan Pangan"
          : "Achieves ISO 22000:2018 Certification for Food Safety",
      date: "February 28, 2026",
      category: language === "id" ? "Sertifikasi" : "Certification",
      image: "https://images.unsplash.com/photo-1700727448575-6f1680cd7d75?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxxdWFsaXR5JTIwY29udHJvbCUyMGxhYm9yYXRvcnl8ZW58MXx8fHwxNzc1NjM1MzgyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      excerpt:
        language === "id"
          ? "PT Inasentra Unisatya berhasil meraih sertifikasi ISO 22000:2018, menegaskan komitmen perusahaan terhadap keamanan dan kualitas pangan. Audit dilakukan oleh lembaga sertifikasi internasional."
          : "PT Inasentra Unisatya successfully achieved ISO 22000:2018 certification, confirming the company's commitment to food safety and quality. Audit conducted by international certification body.",
    },
    {
      id: 3,
      title:
        language === "id"
          ? "Kemitraan Strategis dengan Brand Global Terkemuka"
          : "Strategic Partnership with Leading Global Brand",
      date: "January 20, 2026",
      category: language === "id" ? "Kemitraan" : "Partnership",
      image: "https://images.unsplash.com/photo-1745847768380-2caeadbb3b71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGhhbmRzaGFrZSUyMHBhcnRuZXJzaGlwfGVufDF8fHx8MTc3NTU4OTI5NHww&ixlib=rb-4.1.0&q=80&w=1080",
      excerpt:
        language === "id"
          ? "Kolaborasi jangka panjang untuk memproduksi line produk permen premium yang akan didistribusikan ke seluruh Asia Tenggara dan Timur Tengah."
          : "Long-term collaboration to produce premium candy product lines to be distributed throughout Southeast Asia and the Middle East.",
    },
    {
      id: 4,
      title:
        language === "id"
          ? "Peluncuran Produk Permen Herbal untuk Pasar Farmasi"
          : "Launch of Herbal Candy Product for Pharmaceutical Market",
      date: "December 10, 2025",
      category: language === "id" ? "Produk Baru" : "New Product",
      image: "https://images.unsplash.com/photo-1516826049371-1e7856387270?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaGFybWFjZXV0aWNhbCUyMGxvemVuZ2VzJTIwcGlsbHN8ZW58MXx8fHwxNzc1NjM2NDQzfDA&ixlib=rb-4.1.0&q=80&w=1080",
      excerpt:
        language === "id"
          ? "Inovasi terbaru dengan menghadirkan lozenges herbal berkualitas farmasi untuk meredakan sakit tenggorokan dan batuk. Produk telah mendapat izin edar BPOM."
          : "Latest innovation presenting pharmaceutical-grade herbal lozenges for throat and cough relief. Product has received BPOM distribution permit.",
    },
    {
      id: 5,
      title:
        language === "id"
          ? "Ekspor ke 50 Negara: Pencapaian Milestone Perusahaan"
          : "Export to 50 Countries: Company Milestone Achievement",
      date: "November 5, 2025",
      category: language === "id" ? "Pencapaian" : "Achievement",
      image: "https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjYW5keSUyMGZhY3RvcnklMjBwcm9kdWN0aW9uJTIwbGluZXxlbnwxfHx8fDE3NzU2MzY0NDJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      excerpt:
        language === "id"
          ? "PT Inasentra Unisatya mencapai milestone penting dengan mengekspor produk ke 50 negara di 5 benua. Ekspansi pasar terus dilakukan ke Afrika dan Amerika Latin."
          : "PT Inasentra Unisatya reaches important milestone by exporting products to 50 countries across 5 continents. Market expansion continues to Africa and Latin America.",
    },
    {
      id: 6,
      title:
        language === "id"
          ? "Program CSR: Pelatihan Kewirausahaan untuk UMKM Lokal"
          : "CSR Program: Entrepreneurship Training for Local SMEs",
      date: "October 20, 2025",
      category: language === "id" ? "CSR" : "CSR",
      image: "https://images.unsplash.com/photo-1700727448575-6f1680cd7d75?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxxdWFsaXR5JTIwY29udHJvbCUyMGxhYm9yYXRvcnl8ZW58MXx8fHwxNzc1NjM1MzgyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      excerpt:
        language === "id"
          ? "Program pelatihan gratis untuk 100 UMKM lokal tentang manajemen produksi, quality control, dan pemasaran produk makanan. Bagian dari komitmen perusahaan terhadap pengembangan ekonomi lokal."
          : "Free training program for 100 local SMEs on production management, quality control, and food product marketing. Part of company's commitment to local economic development.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1765054965092-48e2b2157374?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwZmFjdG9yeSUyMGJ1aWxkaW5nJTIwZXh0ZXJpb3J8ZW58MXx8fHwxNzc1NTQzMzIzfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="News"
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
              {language === "id" ? "Berita & Artikel" : "News & Articles"}
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              {language === "id"
                ? "Update terbaru tentang perkembangan perusahaan dan industri"
                : "Latest updates about company and industry developments"}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Article */}
      {newsArticles.length > 0 && (
        <section className="py-20">
          <div className="container mx-auto px-4">
            <motion.div {...fadeInUp}>
              <Card className="overflow-hidden hover:shadow-2xl transition-shadow duration-300">
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="relative h-[400px] md:h-auto">
                    <ImageWithFallback
                      src={newsArticles[0].image}
                      alt={newsArticles[0].title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="inline-block bg-gradient-to-r from-green-500 to-orange-400 text-white px-4 py-2 rounded-full text-sm font-semibold">
                        Featured
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-8 md:p-12 flex flex-col justify-center">
                    <div className="flex items-center space-x-4 mb-4 text-sm text-gray-600">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{newsArticles[0].date}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Tag className="w-4 h-4" />
                        <span>{newsArticles[0].category}</span>
                      </div>
                    </div>
                    <h2 className="text-3xl font-bold mb-4">{newsArticles[0].title}</h2>
                    <p className="text-lg text-gray-600 mb-6">{newsArticles[0].excerpt}</p>
                    <Button className="bg-gradient-to-r from-green-500 to-orange-400 hover:from-green-600 hover:to-orange-500 text-white w-fit">
                      {language === "id" ? "Baca Selengkapnya" : "Read More"}
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </CardContent>
                </div>
              </Card>
            </motion.div>
          </div>
        </section>
      )}

      {/* All Articles */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              {language === "id" ? "Semua Berita" : "All News"}
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsArticles.slice(1).map((article, index) => (
              <motion.div
                key={article.id}
                {...fadeInUp}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <Card className="overflow-hidden group hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
                  <div className="relative h-48 overflow-hidden">
                    <ImageWithFallback
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="inline-block bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-gray-900">
                        {article.category}
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center space-x-2 mb-3 text-sm text-gray-500">
                      <Calendar className="w-4 h-4" />
                      <span>{article.date}</span>
                    </div>
                    <h3 className="text-xl font-bold mb-3 line-clamp-2">{article.title}</h3>
                    <p className="text-gray-600 mb-4 line-clamp-3 flex-1">{article.excerpt}</p>
                    <Button
                      variant="ghost"
                      className="text-green-600 hover:text-green-700 p-0 w-fit"
                    >
                      {language === "id" ? "Baca Selengkapnya" : "Read More"}
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-20 bg-gradient-to-r from-green-500 to-orange-400">
        <div className="container mx-auto px-4">
          <motion.div {...fadeInUp} className="text-center text-white max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold mb-4">
              {language === "id" ? "Tetap Update dengan Newsletter Kami" : "Stay Updated with Our Newsletter"}
            </h2>
            <p className="text-lg mb-8">
              {language === "id"
                ? "Dapatkan berita terbaru, update produk, dan penawaran eksklusif langsung ke email Anda."
                : "Get latest news, product updates, and exclusive offers directly to your email."}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder={language === "id" ? "Alamat email Anda" : "Your email address"}
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <Button size="lg" className="bg-white text-green-600 hover:bg-gray-100">
                {language === "id" ? "Berlangganan" : "Subscribe"}
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
