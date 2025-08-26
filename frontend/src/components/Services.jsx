import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { 
  Monitor, 
  Laptop, 
  HardDrive, 
  Cpu, 
  MemoryStick, 
  Shield, 
  Settings, 
  Zap, 
  Database,
  Wifi,
  Battery,
  Keyboard
} from 'lucide-react';

export const Services = () => {
  const services = [
    {
      icon: <Monitor className="h-8 w-8 text-blue-600" />,
      title: "PC Təmiri",
      description: "Masaüstü kompüterlər üçün tam təmir xidməti",
      features: ["Hardware diaqnostikası", "Komponent dəyişimi", "Performans optimallaşdırması"]
    },
    {
      icon: <Laptop className="h-8 w-8 text-green-600" />,
      title: "Laptop Təmiri", 
      description: "Bütün marka laptoplar üçün peşəkar təmir",
      features: ["Ekran dəyişimi", "Klaviatura təmiri", "Batareya dəyişimi"]
    },
    {
      icon: <HardDrive className="h-8 w-8 text-purple-600" />,
      title: "Hard Disk Təmiri",
      description: "Məlumat bərpası və HDD/SSD təmiri",
      features: ["Məlumat bərpası", "Bad sector təmiri", "SSD quraşdırılması"]
    },
    {
      icon: <Cpu className="h-8 w-8 text-red-600" />,
      title: "Prosessor Xidməti",
      description: "CPU təmiri və dəyişimi xidmətləri",
      features: ["Termal pasta yenilənməsi", "Cooling sistem təmiri", "Prosessor dəyişimi"]
    },
    {
      icon: <MemoryStick className="h-8 w-8 text-orange-600" />,
      title: "RAM Yenilənməsi",
      description: "Yaddaş artırılması və RAM problemləri",
      features: ["RAM test edilməsi", "Yaddaş artırılması", "Kompatibillik yoxlanması"]
    },
    {
      icon: <Shield className="h-8 w-8 text-indigo-600" />,
      title: "Virus Təmizlənməsi",
      description: "Tam antivirus və təhlükəsizlik xidməti",
      features: ["Dərin virus skanı", "Malware təmizlənməsi", "Sistem qoruma quraşdırılması"]
    },
    {
      icon: <Settings className="h-8 w-8 text-teal-600" />,
      title: "Sistem Quraşdırılması",
      description: "Windows və proqram təminatı quraşdırılması",
      features: ["OS quraşdırılması", "Driver yenilənməsi", "Proqram quraşdırılması"]
    },
    {
      icon: <Zap className="h-8 w-8 text-yellow-600" />,
      title: "Güc Təchizatı",
      description: "PSU təmiri və dəyişimi xidmətləri",
      features: ["Güc təchizatı test edilməsi", "PSU dəyişimi", "Voltaj problemləri"]
    },
    {
      icon: <Database className="h-8 w-8 text-pink-600" />,
      title: "Məlumat Bərpası",
      description: "İtirilmiş faylların bərpası xidməti",
      features: ["Fotoşəkil bərpası", "Sənəd bərpası", "Sistem faylı bərpası"]
    },
    {
      icon: <Wifi className="h-8 w-8 text-cyan-600" />,
      title: "Şəbəkə Problemləri",
      description: "İnternet və şəbəkə əlaqə problemləri",
      features: ["WiFi quraşdırılması", "Şəbəkə kartı təmiri", "İnternet sürət optimallaşdırması"]
    },
    {
      icon: <Battery className="h-8 w-8 text-lime-600" />,
      title: "Batareya Xidməti",
      description: "Laptop batareyası təmiri və dəyişimi",
      features: ["Batareya test edilməsi", "Batareya dəyişimi", "Enerji istehlakı optimallaşdırması"]
    },
    {
      icon: <Keyboard className="h-8 w-8 text-rose-600" />,
      title: "Klaviatura/Mouse",
      description: "Giriş cihazlarının təmiri və dəyişimi",
      features: ["Klaviatura təmiri", "Touchpad problemləri", "Mouse və aksesuarlar"]
    }
  ];

  return (
    <section id="xidmetler" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Xidmətlərimiz
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Laptop və PC təmiri sahəsində geniş spektrli peşəkar xidmətlər təqdim edirik. 
            Hər hansı texniki probleminiz varsa, bizə müraciət edin.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="hover:shadow-lg transition-all duration-300 hover:-translate-y-2 border-0 shadow-md bg-gradient-to-br from-white to-gray-50"
            >
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded-lg bg-gray-50">
                    {service.icon}
                  </div>
                  <div>
                    <CardTitle className="text-xl text-gray-900">{service.title}</CardTitle>
                    <CardDescription className="text-gray-600 mt-1">
                      {service.description}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};