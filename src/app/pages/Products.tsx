import { motion } from "motion/react";
import { useLanguage } from "../contexts/LanguageContext";
import { useState } from "react";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Link } from "react-router";
import { ArrowRight, Package, Sparkles, Leaf, Heart } from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export function Products() {
  const { language } = useLanguage();
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", label: language === "id" ? "Semua Produk" : "All Products" },
    { id: "hard", label: language === "id" ? "Hard Candy" : "Hard Candy" },
    { id: "gummy", label: language === "id" ? "Permen Jelly" : "Gummy" },
    { id: "chewy", label: language === "id" ? "Chewy Candy" : "Chewy Candy" },
    { id: "lozenges", label: language === "id" ? "Lozenges" : "Lozenges" },
  ];

  const products = [
    {
      id: 1,
      category: "hard",
      name: language === "id" ? "Permen Keras Buah" : "Fruit Hard Candy",
      image: "https://images.unsplash.com/photo-1766997245402-e28a6021ff91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMGhhcmQlMjBjYW5keSUyMGFzc29ydG1lbnR8ZW58MXx8fHwxNzc1NjM1MzgwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: language === "id" ? "Permen keras dengan rasa buah-buahan segar" : "Hard candy with fresh fruit flavors",
      flavors: language === "id" ? "Strawberry, Orange, Lemon, Grape" : "Strawberry, Orange, Lemon, Grape",
      packaging: language === "id" ? "Sachet, Jar, Kantong" : "Sachet, Jar, Bag",
    },
    {
      id: 2,
      category: "hard",
      name: language === "id" ? "Permen Mint" : "Mint Candy",
      image: "https://images.unsplash.com/photo-1766997245402-e28a6021ff91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMGhhcmQlMjBjYW5keSUyMGFzc29ydG1lbnR8ZW58MXx8fHwxNzc1NjM1MzgwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: language === "id" ? "Permen mint menyegarkan" : "Refreshing mint candy",
      flavors: language === "id" ? "Peppermint, Spearmint" : "Peppermint, Spearmint",
      packaging: language === "id" ? "Roll, Sachet, Tin" : "Roll, Sachet, Tin",
    },
    {
      id: 3,
      category: "gummy",
      name: language === "id" ? "Gummy Bear" : "Gummy Bear",
      image: "https://images.unsplash.com/photo-1606939733655-fb169c7d11db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxndW1teSUyMGJlYXJzJTIwY2FuZHl8ZW58MXx8fHwxNzc1NjM1MzgxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: language === "id" ? "Permen jelly bentuk beruang yang lucu" : "Cute bear-shaped gummy candy",
      flavors: language === "id" ? "Mixed Fruit, Cola, Yogurt" : "Mixed Fruit, Cola, Yogurt",
      packaging: language === "id" ? "Sachet, Jar, Box" : "Sachet, Jar, Box",
    },
    {
      id: 4,
      category: "gummy",
      name: language === "id" ? "Gummy Worms" : "Gummy Worms",
      image: "https://images.unsplash.com/photo-1606939733655-fb169c7d11db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxndW1teSUyMGJlYXJzJTIwY2FuZHl8ZW58MXx8fHwxNzc1NjM1MzgxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: language === "id" ? "Permen jelly bentuk cacing dengan dua rasa" : "Worm-shaped gummy with two flavors",
      flavors: language === "id" ? "Strawberry-Lemon, Orange-Grape" : "Strawberry-Lemon, Orange-Grape",
      packaging: language === "id" ? "Sachet, Jar" : "Sachet, Jar",
    },
    {
      id: 5,
      category: "chewy",
      name: language === "id" ? "Soft Chewy Candy" : "Soft Chewy Candy",
      image: "https://images.unsplash.com/photo-1700694812718-eb712687726c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGV3eSUyMGNhbmR5JTIwdGFmZnl8ZW58MXx8fHwxNzc1NjM2NDQzfDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: language === "id" ? "Permen kenyal lembut dengan tekstur sempurna" : "Soft chewy candy with perfect texture",
      flavors: language === "id" ? "Vanilla, Chocolate, Caramel" : "Vanilla, Chocolate, Caramel",
      packaging: language === "id" ? "Individual wrap, Bag" : "Individual wrap, Bag",
    },
    {
      id: 6,
      category: "chewy",
      name: language === "id" ? "Milk Candy" : "Milk Candy",
      image: "https://images.unsplash.com/photo-1700694812718-eb712687726c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGV3eSUyMGNhbmR5JTIwdGFmZnl8ZW58MXx8fHwxNzc1NjM2NDQzfDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: language === "id" ? "Permen susu kenyal kaya rasa" : "Chewy milk candy rich in flavor",
      flavors: language === "id" ? "Original Milk, Coffee Milk, Chocolate Milk" : "Original Milk, Coffee Milk, Chocolate Milk",
      packaging: language === "id" ? "Individual wrap, Bag" : "Individual wrap, Bag",
    },
    {
      id: 7,
      category: "lozenges",
      name: language === "id" ? "Lozenges Herbal" : "Herbal Lozenges",
      image: "https://images.unsplash.com/photo-1516826049371-1e7856387270?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaGFybWFjZXV0aWNhbCUyMGxvemVuZ2VzJTIwcGlsbHN8ZW58MXx8fHwxNzc1NjM2NDQzfDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: language === "id" ? "Lozenges dengan ekstrak herbal untuk meredakan tenggorokan" : "Lozenges with herbal extract for throat relief",
      flavors: language === "id" ? "Honey Lemon, Mint Eucalyptus, Ginger" : "Honey Lemon, Mint Eucalyptus, Ginger",
      packaging: language === "id" ? "Blister Pack, Roll" : "Blister Pack, Roll",
    },
    {
      id: 8,
      category: "lozenges",
      name: language === "id" ? "Vitamin C Lozenges" : "Vitamin C Lozenges",
      image: "https://images.unsplash.com/photo-1516826049371-1e7856387270?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaGFybWFjZXV0aWNhbCUyMGxvemVuZ2VzJTIwcGlsbHN8ZW58MXx8fHwxNzc1NjM2NDQzfDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: language === "id" ? "Lozenges dengan vitamin C untuk meningkatkan imunitas" : "Lozenges with vitamin C to boost immunity",
      flavors: language === "id" ? "Orange, Lemon, Mixed Berry" : "Orange, Lemon, Mixed Berry",
      packaging: language === "id" ? "Blister Pack, Bottle" : "Blister Pack, Bottle",
    },
  ];

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory);

  const features = [
    {
      icon: Package,
      title: language === "id" ? "Packaging Custom" : "Custom Packaging",
      description: language === "id" ? "Desain kemasan sesuai brand Anda" : "Packaging design according to your brand",
    },
    {
      icon: Sparkles,
      title: language === "id" ? "Rasa Custom" : "Custom Flavor",
      description: language === "id" ? "Formulasi rasa sesuai preferensi" : "Flavor formulation according to preference",
    },
    {
      icon: Leaf,
      title: language === "id" ? "Bahan Natural" : "Natural Ingredients",
      description: language === "id" ? "Opsi bahan alami tersedia" : "Natural ingredient options available",
    },
    {
      icon: Heart,
      title: language === "id" ? "Quality Control" : "Quality Control",
      description: language === "id" ? "Kontrol kualitas ketat di setiap tahap" : "Strict quality control at every stage",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1766997245402-e28a6021ff91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMGhhcmQlMjBjYW5keSUyMGFzc29ydG1lbnR8ZW58MXx8fHwxNzc1NjM1MzgwfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Products"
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
              {language === "id" ? "Produk Kami" : "Our Products"}
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              {language === "id"
                ? "Beragam pilihan permen berkualitas tinggi untuk memenuhi kebutuhan pasar Anda"
                : "Wide range of high-quality candies to meet your market needs"}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gradient-to-r from-green-500 to-orange-400">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                {...fadeInUp}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="text-center text-white"
              >
                <feature.icon className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-sm text-white/90">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div {...fadeInUp} className="text-center mb-8">
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  variant={activeCategory === category.id ? "default" : "outline"}
                  className={
                    activeCategory === category.id
                      ? "bg-gradient-to-r from-green-500 to-orange-400 hover:from-green-600 hover:to-orange-500 text-white"
                      : "border-gray-300 hover:border-green-500"
                  }
                >
                  {category.label}
                </Button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                {...fadeInUp}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <Card className="overflow-hidden group hover:shadow-2xl transition-all duration-300 h-full">
                  <div className="relative h-64 overflow-hidden">
                    <ImageWithFallback
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-3">{product.name}</h3>
                    <p className="text-gray-600 mb-4">{product.description}</p>
                    
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="font-semibold text-gray-700">
                          {language === "id" ? "Varian Rasa: " : "Flavors: "}
                        </span>
                        <span className="text-gray-600">{product.flavors}</span>
                      </div>
                      <div>
                        <span className="font-semibold text-gray-700">
                          {language === "id" ? "Kemasan: " : "Packaging: "}
                        </span>
                        <span className="text-gray-600">{product.packaging}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-orange-50">
        <div className="container mx-auto px-4">
          <motion.div {...fadeInUp} className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-6">
              {language === "id"
                ? "Butuh Produk Custom?"
                : "Need Custom Products?"}
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              {language === "id"
                ? "Kami siap membantu Anda mengembangkan produk permen dengan rasa, bentuk, dan kemasan sesuai brand Anda. Hubungi kami untuk konsultasi gratis."
                : "We are ready to help you develop candy products with flavors, shapes, and packaging according to your brand. Contact us for a free consultation."}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="bg-gradient-to-r from-green-500 to-orange-400 hover:from-green-600 hover:to-orange-500 text-white">
                  {language === "id" ? "Hubungi Kami" : "Contact Us"}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Link to="/services">
                <Button size="lg" variant="outline" className="border-green-500 text-green-600 hover:bg-green-50">
                  {language === "id" ? "Lihat Layanan OEM" : "View OEM Services"}
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
