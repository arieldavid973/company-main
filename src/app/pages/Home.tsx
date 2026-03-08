import { Link } from "react-router";
import { motion } from "motion/react";
import { useLanguage } from "../contexts/LanguageContext";
import {
  Award,
  Globe2,
  Shield,
  TrendingUp,
  Users,
  Factory,
  ArrowRight,
  CheckCircle,
  MessageSquareQuote,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export function Home() {
  const { t, language } = useLanguage();

  const heroSlides = [
    {
      image: "https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjYW5keSUyMGZhY3RvcnklMjBwcm9kdWN0aW9uJTIwbGluZXxlbnwxfHx8fDE3NzU2MzY0NDJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: t("hero.title"),
      subtitle: t("hero.subtitle"),
    },
  ];

  const stats = [
    { label: language === "id" ? "40+ Tahun" : "40+ Years", value: language === "id" ? "Pengalaman" : "Experience", icon: Award },
    { label: language === "id" ? "50+" : "50+", value: language === "id" ? "Negara Ekspor" : "Export Countries", icon: Globe2 },
    { label: language === "id" ? "100%" : "100%", value: language === "id" ? "Bersertifikat" : "Certified", icon: Shield },
    { label: language === "id" ? "10,000+" : "10,000+", value: language === "id" ? "Ton/Tahun" : "Tons/Year", icon: TrendingUp },
  ];

  const products = [
    {
      title: t("products.hardcandy"),
      image: "https://images.unsplash.com/photo-1766997245402-e28a6021ff91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMGhhcmQlMjBjYW5keSUyMGFzc29ydG1lbnR8ZW58MXx8fHwxNzc1NjM1MzgwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: language === "id" ? "Permen keras berkualitas dengan berbagai rasa" : "High-quality hard candy with various flavors",
    },
    {
      title: t("products.gummy"),
      image: "https://images.unsplash.com/photo-1606939733655-fb169c7d11db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxndW1teSUyMGJlYXJzJTIwY2FuZHl8ZW58MXx8fHwxNzc1NjM1MzgxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: language === "id" ? "Permen jelly lembut dan kenyal" : "Soft and chewy gummy candies",
    },
    {
      title: t("products.chewy"),
      image: "https://images.unsplash.com/photo-1700694812718-eb712687726c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGV3eSUyMGNhbmR5JTIwdGFmZnl8ZW58MXx8fHwxNzc1NjM2NDQzfDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: language === "id" ? "Permen kenyal dengan tekstur sempurna" : "Chewy candy with perfect texture",
    },
    {
      title: t("products.lozenges"),
      image: "https://images.unsplash.com/photo-1516826049371-1e7856387270?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaGFybWFjZXV0aWNhbCUyMGxvemVuZ2VzJTIwcGlsbHN8ZW58MXx8fHwxNzc1NjM2NDQzfDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: language === "id" ? "Lozenges untuk aplikasi farmasi" : "Lozenges for pharmaceutical applications",
    },
  ];

  const whyChooseUs = [
    {
      icon: Award,
      title: t("why.experience"),
      description: language === "id" ? "Dipercaya sejak 1978 dalam produksi permen berkualitas" : "Trusted since 1978 in quality candy production",
    },
    {
      icon: Shield,
      title: t("why.certified"),
      description: language === "id" ? "Standar internasional dengan sertifikasi lengkap" : "International standards with complete certifications",
    },
    {
      icon: Globe2,
      title: t("why.export"),
      description: language === "id" ? "Produk kami telah dipercaya di lebih dari 50 negara" : "Our products are trusted in over 50 countries",
    },
    {
      icon: Factory,
      title: language === "id" ? "Fasilitas Modern" : "Modern Facilities",
      description: language === "id" ? "Pabrik dengan teknologi produksi terkini" : "Factory with latest production technology",
    },
  ];

  const workflow = [
    {
      step: "01",
      title: language === "id" ? "Konsultasi" : "Consultation",
      description: language === "id" ? "Diskusi kebutuhan dan spesifikasi produk" : "Discuss your needs and product specifications",
    },
    {
      step: "02",
      title: language === "id" ? "Pengembangan Produk" : "Product Development",
      description: language === "id" ? "Formulasi dan sampling produk" : "Product formulation and sampling",
    },
    {
      step: "03",
      title: language === "id" ? "Produksi" : "Production",
      description: language === "id" ? "Produksi massal dengan quality control ketat" : "Mass production with strict quality control",
    },
    {
      step: "04",
      title: language === "id" ? "Pengiriman" : "Delivery",
      description: language === "id" ? "Distribusi tepat waktu ke seluruh dunia" : "Timely distribution worldwide",
    },
  ];

  const testimonials = [
    {
      name: "John Smith",
      company: "Global Confectionery Ltd.",
      message: language === "id" ? "Partner manufaktur permen terbaik yang pernah kami ajak kerja sama. Kualitas konsisten dan pengiriman tepat waktu." : "The best candy manufacturing partner we've ever worked with. Consistent quality and on-time delivery.",
      avatar: "https://ui-avatars.com/api/?name=John+Smith&background=10b981&color=fff",
    },
    {
      name: "Maria Garcia",
      company: "Sweet Brands Inc.",
      message: language === "id" ? "PT Inasentra Unisatya membantu kami mengembangkan produk private label yang sukses di pasar." : "PT Inasentra Unisatya helped us develop a successful private label product in the market.",
      avatar: "https://ui-avatars.com/api/?name=Maria+Garcia&background=f97316&color=fff",
    },
    {
      name: "Ahmed Al-Rashid",
      company: "Desert Sweets Co.",
      message: language === "id" ? "Sertifikasi Halal dan standar kualitas internasional membuat kami percaya untuk ekspor ke Timur Tengah." : "Halal certification and international quality standards give us confidence to export to the Middle East.",
      avatar: "https://ui-avatars.com/api/?name=Ahmed+AlRashid&background=10b981&color=fff",
    },
  ];

  const clients = [
    { name: "Client 1", logo: "https://ui-avatars.com/api/?name=Client+1&background=e5e7eb&color=374151&size=120" },
    { name: "Client 2", logo: "https://ui-avatars.com/api/?name=Client+2&background=e5e7eb&color=374151&size=120" },
    { name: "Client 3", logo: "https://ui-avatars.com/api/?name=Client+3&background=e5e7eb&color=374151&size=120" },
    { name: "Client 4", logo: "https://ui-avatars.com/api/?name=Client+4&background=e5e7eb&color=374151&size=120" },
    { name: "Client 5", logo: "https://ui-avatars.com/api/?name=Client+5&background=e5e7eb&color=374151&size=120" },
    { name: "Client 6", logo: "https://ui-avatars.com/api/?name=Client+6&background=e5e7eb&color=374151&size=120" },
  ];

  const news = [
    {
      title: language === "id" ? "Ekspansi Pabrik Baru di Jakarta Timur" : "New Factory Expansion in East Jakarta",
      date: "March 15, 2026",
      image: "https://images.unsplash.com/photo-1765054965092-48e2b2157374?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwZmFjdG9yeSUyMGJ1aWxkaW5nJTIwZXh0ZXJpb3J8ZW58MXx8fHwxNzc1NTQzMzIzfDA&ixlib=rb-4.1.0&q=80&w=1080",
      excerpt: language === "id" ? "Investasi baru untuk meningkatkan kapasitas produksi hingga 30%" : "New investment to increase production capacity by 30%",
    },
    {
      title: language === "id" ? "Sertifikasi ISO 22000:2018 Berhasil Diraih" : "ISO 22000:2018 Certification Successfully Achieved",
      date: "February 28, 2026",
      image: "https://images.unsplash.com/photo-1700727448575-6f1680cd7d75?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxxdWFsaXR5JTIwY29udHJvbCUyMGxhYm9yYXRvcnl8ZW58MXx8fHwxNzc1NjM1MzgyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      excerpt: language === "id" ? "Komitmen kami terhadap keamanan dan kualitas pangan" : "Our commitment to food safety and quality",
    },
    {
      title: language === "id" ? "Kemitraan Strategis dengan Brand Global" : "Strategic Partnership with Global Brand",
      date: "January 20, 2026",
      image: "https://images.unsplash.com/photo-1745847768380-2caeadbb3b71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGhhbmRzaGFrZSUyMHBhcnRuZXJzaGlwfGVufDF8fHx8MTc3NTU4OTI5NHww&ixlib=rb-4.1.0&q=80&w=1080",
      excerpt: language === "id" ? "Kolaborasi untuk menghadirkan produk inovatif ke pasar Asia" : "Collaboration to bring innovative products to Asian market",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src={heroSlides[0].image}
            alt="Factory"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
        </div>

        <div className="container mx-auto px-4 z-10 text-white">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              {heroSlides[0].title}
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200">
              {heroSlides[0].subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact">
                <Button size="lg" className="bg-gradient-to-r from-green-500 to-orange-400 hover:from-green-600 hover:to-orange-500 text-white text-lg px-8 py-6">
                  {t("hero.cta1")}
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/products">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-gray-900 text-lg px-8 py-6">
                  {t("hero.cta2")}
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-green-500 to-orange-400">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                {...fadeInUp}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="text-center text-white"
              >
                <stat.icon className="w-12 h-12 mx-auto mb-4" />
                <div className="text-4xl font-bold mb-2">{stat.label}</div>
                <div className="text-lg">{stat.value}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Logos */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {language === "id" ? "Dipercaya Oleh Brand Terkemuka" : "Trusted by Leading Brands"}
            </h2>
          </motion.div>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-8 items-center">
            {clients.map((client, index) => (
              <motion.div
                key={index}
                {...fadeInUp}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="flex items-center justify-center"
              >
                <ImageWithFallback
                  src={client.logo}
                  alt={client.name}
                  className="w-24 h-24 object-contain opacity-60 hover:opacity-100 transition-opacity"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeInUp}>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1765054965092-48e2b2157374?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwZmFjdG9yeSUyMGJ1aWxkaW5nJTIwZXh0ZXJpb3J8ZW58MXx8fHwxNzc1NTQzMzIzfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Factory Building"
                className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
              />
            </motion.div>
            <motion.div {...fadeInUp} transition={{ delay: 0.2 }}>
              <h2 className="text-4xl font-bold mb-6">{t("about.title")}</h2>
              <p className="text-lg text-gray-600 mb-6">
                {t("about.description")}
              </p>
              <p className="text-gray-600 mb-8">
                {language === "id"
                  ? "Dengan fasilitas produksi modern dan tim profesional berpengalaman, kami siap membantu Anda mengembangkan produk permen yang sukses di pasar."
                  : "With modern production facilities and experienced professional team, we are ready to help you develop successful candy products in the market."}
              </p>
              <Link to="/about">
                <Button className="bg-gradient-to-r from-green-500 to-orange-400 hover:from-green-600 hover:to-orange-500 text-white">
                  {language === "id" ? "Pelajari Lebih Lanjut" : "Learn More"}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">{t("products.title")}</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {language === "id"
                ? "Kami memproduksi berbagai jenis permen berkualitas tinggi untuk memenuhi kebutuhan pasar global"
                : "We produce various types of high-quality candies to meet global market needs"}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={index}
                {...fadeInUp}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <Card className="overflow-hidden group hover:shadow-2xl transition-all duration-300">
                  <div className="relative h-64 overflow-hidden">
                    <ImageWithFallback
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-2">{product.title}</h3>
                    <p className="text-gray-600 text-sm">{product.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div {...fadeInUp} className="text-center mt-12">
            <Link to="/products">
              <Button size="lg" variant="outline" className="border-green-500 text-green-600 hover:bg-green-50">
                {language === "id" ? "Lihat Semua Produk" : "View All Products"}
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">{t("why.title")}</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {language === "id"
                ? "Keunggulan yang membuat kami menjadi partner terpercaya dalam industri manufaktur permen"
                : "Advantages that make us a trusted partner in the candy manufacturing industry"}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={index}
                {...fadeInUp}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <Card className="p-6 hover:shadow-xl transition-shadow duration-300 h-full">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-500 to-orange-400 flex items-center justify-center mb-4">
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-orange-50">
        <div className="container mx-auto px-4">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              {language === "id" ? "Alur Kerja Sama" : "Collaboration Workflow"}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {language === "id"
                ? "Proses sederhana dan transparan dari konsultasi hingga produk siap distribusi"
                : "Simple and transparent process from consultation to ready-to-distribute products"}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {workflow.map((step, index) => (
              <motion.div
                key={index}
                {...fadeInUp}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="relative"
              >
                <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-shadow duration-300">
                  <div className="text-6xl font-bold text-green-500/20 mb-4">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                  <CheckCircle className="w-8 h-8 text-green-500 mt-4" />
                </div>
                {index < workflow.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="w-8 h-8 text-green-500" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              {language === "id" ? "Testimoni Klien" : "Client Testimonials"}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {language === "id"
                ? "Apa kata klien kami tentang kualitas produk dan layanan kami"
                : "What our clients say about our product quality and services"}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                {...fadeInUp}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <Card className="p-6 h-full hover:shadow-xl transition-shadow duration-300">
                  <MessageSquareQuote className="w-10 h-10 text-green-500 mb-4" />
                  <p className="text-gray-600 mb-6 italic">"{testimonial.message}"</p>
                  <div className="flex items-center space-x-3">
                    <ImageWithFallback
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full"
                    />
                    <div>
                      <div className="font-bold">{testimonial.name}</div>
                      <div className="text-sm text-gray-500">{testimonial.company}</div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              {language === "id" ? "Berita Terbaru" : "Latest News"}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {language === "id"
                ? "Update terbaru tentang perkembangan perusahaan dan industri"
                : "Latest updates about company and industry developments"}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {news.map((article, index) => (
              <motion.div
                key={index}
                {...fadeInUp}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <Card className="overflow-hidden group hover:shadow-2xl transition-all duration-300">
                  <div className="relative h-48 overflow-hidden">
                    <ImageWithFallback
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <CardContent className="p-6">
                    <div className="text-sm text-gray-500 mb-2">{article.date}</div>
                    <h3 className="text-xl font-bold mb-3 line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-2">{article.excerpt}</p>
                    <Button variant="ghost" className="text-green-600 hover:text-green-700 p-0">
                      {language === "id" ? "Baca Selengkapnya" : "Read More"}
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div {...fadeInUp} className="text-center mt-12">
            <Link to="/news">
              <Button size="lg" variant="outline" className="border-green-500 text-green-600 hover:bg-green-50">
                {language === "id" ? "Lihat Semua Berita" : "View All News"}
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-gradient-to-r from-green-500 to-orange-400">
        <div className="container mx-auto px-4">
          <motion.div {...fadeInUp} className="text-center text-white max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              {language === "id"
                ? "Siap Memulai Kerjasama?"
                : "Ready to Start Partnership?"}
            </h2>
            <p className="text-xl mb-8">
              {language === "id"
                ? "Hubungi kami hari ini dan mulai kembangkan brand permen Anda bersama PT Inasentra Unisatya"
                : "Contact us today and start developing your candy brand with PT Inasentra Unisatya"}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="bg-white text-green-600 hover:bg-gray-100 text-lg px-8 py-6">
                  {t("hero.cta1")}
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/services">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 text-lg px-8 py-6">
                  {language === "id" ? "Pelajari Layanan Kami" : "Learn Our Services"}
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
