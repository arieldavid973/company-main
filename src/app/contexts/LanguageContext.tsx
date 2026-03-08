import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'id' | 'en';

interface Translations {
  [key: string]: {
    id: string;
    en: string;
  };
}

const translations: Translations = {
  // Navigation
  'nav.home': { id: 'Beranda', en: 'Home' },
  'nav.about': { id: 'Tentang Kami', en: 'About Us' },
  'nav.products': { id: 'Produk', en: 'Products' },
  'nav.services': { id: 'Layanan', en: 'Services' },
  'nav.news': { id: 'Berita', en: 'News' },
  'nav.contact': { id: 'Kontak', en: 'Contact' },
  
  // Hero
  'hero.title': { id: 'Produsen Permen Terpercaya Sejak 1978', en: 'Trusted Candy Manufacturer Since 1978' },
  'hero.subtitle': { id: 'Solusi OEM & Private Label Permen Berkualitas Tinggi', en: 'High-quality OEM & Private Label Candy Solutions' },
  'hero.cta1': { id: 'Dapatkan Penawaran', en: 'Get a Quote' },
  'hero.cta2': { id: 'Lihat Produk', en: 'Our Products' },
  
  // About
  'about.title': { id: 'Tentang PT Inasentra Unisatya', en: 'About PT Inasentra Unisatya' },
  'about.description': { id: 'Kami adalah produsen permen terkemuka dengan pengalaman lebih dari 40 tahun dalam industri manufaktur permen dan confectionery.', en: 'We are a leading candy manufacturer with over 40 years of experience in the candy and confectionery manufacturing industry.' },
  
  // Products
  'products.title': { id: 'Produk Kami', en: 'Our Products' },
  'products.hardcandy': { id: 'Hard Candy', en: 'Hard Candy' },
  'products.gummy': { id: 'Permen Jelly', en: 'Gummy' },
  'products.chewy': { id: 'Chewy Candy', en: 'Chewy Candy' },
  'products.lozenges': { id: 'Lozenges', en: 'Lozenges' },
  
  // Services
  'services.title': { id: 'Layanan OEM & Maklon', en: 'OEM & Contract Manufacturing' },
  'services.customization': { id: 'Formulasi Khusus', en: 'Custom Formulation' },
  'services.branding': { id: 'Branding & Packaging', en: 'Branding & Packaging' },
  'services.production': { id: 'Produksi Massal', en: 'Mass Production' },
  
  // Why Choose Us
  'why.title': { id: 'Mengapa Memilih Kami', en: 'Why Choose Us' },
  'why.experience': { id: '40+ Tahun Pengalaman', en: '40+ Years Experience' },
  'why.certified': { id: 'Bersertifikat ISO, Halal, HACCP', en: 'Certified ISO, Halal, HACCP' },
  'why.export': { id: 'Ekspor ke Seluruh Dunia', en: 'Export Worldwide' },
  
  // Contact
  'contact.title': { id: 'Hubungi Kami', en: 'Contact Us' },
  'contact.name': { id: 'Nama', en: 'Name' },
  'contact.email': { id: 'Email', en: 'Email' },
  'contact.phone': { id: 'Telepon', en: 'Phone' },
  'contact.message': { id: 'Pesan', en: 'Message' },
  'contact.send': { id: 'Kirim Pesan', en: 'Send Message' },
  
  // Footer
  'footer.company': { id: 'Perusahaan', en: 'Company' },
  'footer.contact': { id: 'Kontak', en: 'Contact' },
  'footer.follow': { id: 'Ikuti Kami', en: 'Follow Us' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('id');

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};