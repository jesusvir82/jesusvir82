import React from 'react';
import { Button } from './ui/button';
import { Shield, Clock, Users, CheckCircle } from 'lucide-react';

export const Hero = () => {
  return (
    <section id="ana-sehife" className="relative bg-gradient-to-br from-slate-50 to-blue-50 py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Laptop və PC 
              <span className="text-blue-600"> Təmir Xidməti</span>
            </h1>
            
            <p className="text-xl text-gray-600 leading-relaxed">
              Peşəkar texniklərimiz ilə kompüter və laptoplarınızı sürətli və keyfiyyətli şəkildə təmir edirik. 
              Bakıda ən etibarlı təmir xidməti.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg transition-all duration-300 hover:scale-105"
                onClick={() => {
                  const contactSection = document.getElementById('elaqe');
                  contactSection?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                İndi Randevu Al
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-4 text-lg transition-all duration-300"
                onClick={() => {
                  const contactSection = document.getElementById('elaqe');
                  contactSection?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Bizimlə Əlaqə
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
              <div className="text-center">
                <div className="bg-blue-100 rounded-full p-4 mx-auto w-16 h-16 flex items-center justify-center mb-3">
                  <Shield className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900">Zəmanətli</h3>
                <p className="text-sm text-gray-600">6 ay zəmanət</p>
              </div>
              
              <div className="text-center">
                <div className="bg-green-100 rounded-full p-4 mx-auto w-16 h-16 flex items-center justify-center mb-3">
                  <Clock className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-900">Sürətli</h3>
                <p className="text-sm text-gray-600">24 saat ərzində</p>
              </div>
              
              <div className="text-center">
                <div className="bg-purple-100 rounded-full p-4 mx-auto w-16 h-16 flex items-center justify-center mb-3">
                  <Users className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="font-semibold text-gray-900">Peşəkar</h3>
                <p className="text-sm text-gray-600">10+ il təcrübə</p>
              </div>
              
              <div className="text-center">
                <div className="bg-orange-100 rounded-full p-4 mx-auto w-16 h-16 flex items-center justify-center mb-3">
                  <CheckCircle className="h-8 w-8 text-orange-600" />
                </div>
                <h3 className="font-semibold text-gray-900">Keyfiyyət</h3>
                <p className="text-sm text-gray-600">Orijinal hissələr</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-500">
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Təcili Təmir</h3>
                  <div className="text-5xl font-bold text-blue-600 mb-2">24 saat</div>
                  <p className="text-gray-600">ərzində hazır</p>
                </div>
                
                <div className="border-t pt-6">
                  <h4 className="font-semibold text-gray-900 mb-4">Populyar Xidmətlər:</h4>
                  <div className="space-y-3">
                    <div className="flex items-center text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      <span>Virus təmizlənməsi</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      <span>Sistem quraşdırılması</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      <span>Hardware dəyişimi</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};