import { motion } from "motion/react";
import { useLanguage } from "../contexts/LanguageContext";
import { useState } from "react";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from "lucide-react";
import { toast } from "sonner";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export function Contact() {
  const { language } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(
      language === "id"
        ? "Terima kasih! Pesan Anda telah dikirim. Kami akan menghubungi Anda segera."
        : "Thank you! Your message has been sent. We will contact you soon."
    );
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      message: "",
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: language === "id" ? "Alamat" : "Address",
      content: "Jl. Industri Raya No. 123, Jakarta Timur 13920, Indonesia",
    },
    {
      icon: Phone,
      title: language === "id" ? "Telepon" : "Phone",
      content: "+62 21 1234 5678",
    },
    {
      icon: Mail,
      title: language === "id" ? "Email" : "Email",
      content: "info@inasentra.com",
    },
    {
      icon: Clock,
      title: language === "id" ? "Jam Kerja" : "Working Hours",
      content: language === "id" ? "Senin - Jumat: 08:00 - 17:00 WIB" : "Monday - Friday: 08:00 - 17:00 WIB",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden bg-gradient-to-r from-green-500 to-orange-400">
        <div className="container mx-auto px-4 z-10 text-white text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              {language === "id" ? "Hubungi Kami" : "Contact Us"}
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              {language === "id"
                ? "Kami siap membantu kebutuhan manufaktur permen Anda"
                : "We are ready to help with your candy manufacturing needs"}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                {...fadeInUp}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <Card className="p-6 text-center hover:shadow-xl transition-shadow duration-300">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-500 to-orange-400 flex items-center justify-center mx-auto mb-4">
                    <info.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-bold mb-2">{info.title}</h3>
                  <p className="text-gray-600 text-sm">{info.content}</p>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div {...fadeInUp}>
              <Card className="p-8">
                <h2 className="text-3xl font-bold mb-6">
                  {language === "id" ? "Kirim Pesan" : "Send Message"}
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name">{language === "id" ? "Nama Lengkap" : "Full Name"} *</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="mt-1"
                      placeholder={language === "id" ? "Masukkan nama Anda" : "Enter your name"}
                    />
                  </div>

                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="mt-1"
                      placeholder={language === "id" ? "Masukkan email Anda" : "Enter your email"}
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone">{language === "id" ? "Nomor Telepon" : "Phone Number"}</Label>
                    <Input
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="mt-1"
                      placeholder={language === "id" ? "Masukkan nomor telepon" : "Enter phone number"}
                    />
                  </div>

                  <div>
                    <Label htmlFor="company">{language === "id" ? "Nama Perusahaan" : "Company Name"}</Label>
                    <Input
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="mt-1"
                      placeholder={language === "id" ? "Masukkan nama perusahaan" : "Enter company name"}
                    />
                  </div>

                  <div>
                    <Label htmlFor="message">{language === "id" ? "Pesan" : "Message"} *</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="mt-1"
                      placeholder={
                        language === "id"
                          ? "Ceritakan kebutuhan Anda..."
                          : "Tell us about your needs..."
                      }
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-gradient-to-r from-green-500 to-orange-400 hover:from-green-600 hover:to-orange-500 text-white"
                  >
                    <Send className="mr-2 w-5 h-5" />
                    {language === "id" ? "Kirim Pesan" : "Send Message"}
                  </Button>
                </form>
              </Card>
            </motion.div>

            {/* Map & Additional Info */}
            <motion.div {...fadeInUp} transition={{ delay: 0.2 }}>
              <div className="space-y-6">
                {/* Google Maps */}
                <Card className="overflow-hidden">
                  <div className="h-[400px] bg-gray-200">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.2087540162!2d106.92444!3d-6.2383!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTQnMTcuOSJTIDEwNsKwNTUnMjcuOSJF!5e0!3m2!1sen!2sid!4v1234567890"
                      width="100%"
                      height="400"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="PT Inasentra Unisatya Location"
                    />
                  </div>
                </Card>

                {/* WhatsApp CTA */}
                <Card className="p-6 bg-gradient-to-br from-green-50 to-orange-50">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-orange-400 flex items-center justify-center flex-shrink-0">
                      <MessageCircle className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2">
                        {language === "id" ? "Butuh Respon Cepat?" : "Need Quick Response?"}
                      </h3>
                      <p className="text-gray-600 mb-4">
                        {language === "id"
                          ? "Hubungi kami melalui WhatsApp untuk respons yang lebih cepat"
                          : "Contact us via WhatsApp for faster response"}
                      </p>
                      <Button
                        className="bg-gradient-to-r from-green-500 to-orange-400 hover:from-green-600 hover:to-orange-500 text-white"
                        onClick={() => window.open("https://wa.me/6281234567890", "_blank")}
                      >
                        <MessageCircle className="mr-2 w-4 h-4" />
                        WhatsApp
                      </Button>
                    </div>
                  </div>
                </Card>

                {/* Office Hours */}
                <Card className="p-6">
                  <h3 className="text-xl font-bold mb-4">
                    {language === "id" ? "Jam Operasional" : "Operating Hours"}
                  </h3>
                  <div className="space-y-2 text-gray-600">
                    <div className="flex justify-between">
                      <span>{language === "id" ? "Senin - Jumat" : "Monday - Friday"}</span>
                      <span className="font-semibold">08:00 - 17:00 WIB</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{language === "id" ? "Sabtu" : "Saturday"}</span>
                      <span className="font-semibold">08:00 - 12:00 WIB</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{language === "id" ? "Minggu" : "Sunday"}</span>
                      <span className="font-semibold text-red-500">
                        {language === "id" ? "Tutup" : "Closed"}
                      </span>
                    </div>
                  </div>
                </Card>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              {language === "id" ? "Pertanyaan Umum" : "Frequently Asked Questions"}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {language === "id"
                ? "Beberapa pertanyaan yang sering diajukan oleh calon klien kami"
                : "Some questions frequently asked by our prospective clients"}
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-4">
            {[
              {
                q: language === "id" ? "Berapa minimum order quantity (MOQ)?" : "What is the minimum order quantity (MOQ)?",
                a: language === "id"
                  ? "MOQ kami bervariasi tergantung jenis produk dan spesifikasi. Untuk informasi detail, silakan hubungi tim kami."
                  : "Our MOQ varies depending on product type and specifications. For detailed information, please contact our team.",
              },
              {
                q: language === "id" ? "Berapa lama lead time produksi?" : "How long is the production lead time?",
                a: language === "id"
                  ? "Lead time produksi umumnya 4-8 minggu tergantung kompleksitas produk dan volume order."
                  : "Production lead time is generally 4-8 weeks depending on product complexity and order volume.",
              },
              {
                q: language === "id" ? "Apakah bisa custom formula dan kemasan?" : "Can we customize formula and packaging?",
                a: language === "id"
                  ? "Ya, kami menyediakan layanan custom formula, rasa, dan desain kemasan sesuai kebutuhan brand Anda."
                  : "Yes, we provide custom formula, flavor, and packaging design services according to your brand needs.",
              },
              {
                q: language === "id" ? "Sertifikasi apa saja yang dimiliki?" : "What certifications do you have?",
                a: language === "id"
                  ? "Kami memiliki sertifikasi ISO 9001, ISO 22000, HACCP, Halal MUI, GMP, dan izin edar BPOM."
                  : "We have ISO 9001, ISO 22000, HACCP, Halal MUI, GMP certifications, and BPOM distribution permit.",
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                {...fadeInUp}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <Card className="p-6 hover:shadow-lg transition-shadow duration-300">
                  <h3 className="font-bold text-lg mb-2">{faq.q}</h3>
                  <p className="text-gray-600">{faq.a}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
