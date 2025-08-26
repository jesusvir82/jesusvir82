import React from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock,
  Facebook,
  Instagram,
  MessageCircle
} from 'lucide-react';
import { mockData } from '../mock';

export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white">repeon</h3>
            <p className="text-gray-300 leading-relaxed">
              Laptop və PC təmir sahəsində 10+ il təcrübəsi olan peşəkar komanda. 
              Sürətli, keyfiyyətli və zəmanətli xidmət.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="bg-blue-600 hover:bg-blue-700 p-2 rounded-full transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="bg-pink-600 hover:bg-pink-700 p-2 rounded-full transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="bg-green-600 hover:bg-green-700 p-2 rounded-full transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Sürətli Keçidlər</h4>
            <ul className="space-y-2">
              <li>
                <a href="#ana-sehife" className="text-gray-300 hover:text-white transition-colors">
                  Ana Səhifə
                </a>
              </li>
              <li>
                <a href="#xidmetler" className="text-gray-300 hover:text-white transition-colors">
                  Xidmətlər
                </a>
              </li>
              <li>
                <a href="#qiymetler" className="text-gray-300 hover:text-white transition-colors">
                  Qiymətlər
                </a>
              </li>
              <li>
                <a href="#haqqimizda" className="text-gray-300 hover:text-white transition-colors">
                  Haqqımızda
                </a>
              </li>
              <li>
                <a href="#elaqe" className="text-gray-300 hover:text-white transition-colors">
                  Əlaqə
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Xidmətlər</h4>
            <ul className="space-y-2">
              <li className="text-gray-300">PC Təmiri</li>
              <li className="text-gray-300">Laptop Təmiri</li>
              <li className="text-gray-300">Virus Təmizlənməsi</li>
              <li className="text-gray-300">Hardware Dəyişimi</li>
              <li className="text-gray-300">Məlumat Bərpası</li>
              <li className="text-gray-300">Sistem Quraşdırılması</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Əlaqə Məlumatları</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-blue-400" />
                <span className="text-gray-300">{mockData.company.phone}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-blue-400" />
                <span className="text-gray-300">{mockData.company.email}</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-blue-400 mt-1" />
                <span className="text-gray-300">{mockData.company.address}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-blue-400" />
                <span className="text-gray-300">{mockData.company.workingHours}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm">
              © 2024 repeon. Bütün hüquqlar qorunur.
            </div>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Məxfilik Siyasəti
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                İstifadə Şərtləri
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Zəmanət Şərtləri
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};