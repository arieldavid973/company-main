import { Link } from "react-router";
import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-orange-400 flex items-center justify-center">
                <span className="text-white text-xl font-bold">IU</span>
              </div>
              <div>
                <h3 className="font-bold">PT Inasentra Unisatya</h3>
                <p className="text-xs text-gray-400">Since 1978</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              {t("about.description")}
            </p>
            <div className="flex space-x-3">
              <a href="#" className="hover:text-green-400 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-green-400 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-green-400 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-green-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-bold mb-4">{t("footer.company")}</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link to="/about" className="hover:text-green-400 transition-colors">
                  {t("nav.about")}
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-green-400 transition-colors">
                  {t("nav.products")}
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-green-400 transition-colors">
                  {t("nav.services")}
                </Link>
              </li>
              <li>
                <Link to="/news" className="hover:text-green-400 transition-colors">
                  {t("nav.news")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-bold mb-4">{t("products.title")}</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="hover:text-green-400 transition-colors cursor-pointer">
                {t("products.hardcandy")}
              </li>
              <li className="hover:text-green-400 transition-colors cursor-pointer">
                {t("products.gummy")}
              </li>
              <li className="hover:text-green-400 transition-colors cursor-pointer">
                {t("products.chewy")}
              </li>
              <li className="hover:text-green-400 transition-colors cursor-pointer">
                {t("products.lozenges")}
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold mb-4">{t("footer.contact")}</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>Jl. Industri Raya No. 123, Jakarta Timur, Indonesia</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>+62 21 1234 5678</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>info@inasentra.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2026 PT Inasentra Unisatya. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
