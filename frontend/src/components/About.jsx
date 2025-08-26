import React from 'react';
import { Card, CardContent } from './ui/card';
import { 
  Users, 
  Award, 
  Clock, 
  Shield,
  CheckCircle,
  Target,
  Heart,
  Wrench
} from 'lucide-react';

export const About = () => {
  const features = [
    {
      icon: <Users className="h-8 w-8 text-blue-600" />,
      title: "Peşəkar Komanda",
      description: "10+ il təcrübəli və sertifikatlı texniklər"
    },
    {
      icon: <Award className="h-8 w-8 text-green-600" />,
      title: "Keyfiyyət Zəmanəti",
      description: "Bütün işlərimizə 6 ay zəmanət veririk"
    },
    {
      icon: <Clock className="h-8 w-8 text-purple-600" />,
      title: "Sürətli Xidmət",
      description: "24 saat ərzində təmir işlərini tamamlayırıq"
    },
    {
      icon: <Shield className="h-8 w-8 text-red-600" />,
      title: "Etibarlı Xidmət",
      description: "500+ müştəri bizə etibar edir"
    }
  ];

  const values = [
    {
      icon: <Target className="h-6 w-6 text-blue-600" />,
      title: "Peşəkarlıq",
      description: "Hər işi ən yüksək standartlarda yerinə yetiririk"
    },
    {
      icon: <Heart className="h-6 w-6 text-red-600" />,
      title: "Müştəri Məmnuniyyəti",
      description: "Müştərilərimizin məmnuniyyəti bizim prioritetimizdir"
    },
    {
      icon: <Wrench className="h-6 w-6 text-green-600" />,
      title: "İnnovasiya",
      description: "Ən son texnologiya və avadanlıqlardan istifadə edirik"
    }
  ];

  return (
    <section id="haqqimizda" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Haqqımızda
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            2014-cü ildən bəri Bakı şəhərində laptop və PC təmir sahəsində fəaliyyət göstəririk. 
            Məqsədimiz müştərilərimizə ən keyfiyyətli və sürətli texniki dəstək təqdim etməkdir.
          </p>
        </div>

        {/* Main Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-2 border-0 shadow-md"
            >
              <CardContent className="p-6">
                <div className="bg-gray-50 rounded-full p-4 w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-gray-900">
              Bizim Hekayəmiz
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Repeon komandası 2014-cü ildə kiçik bir təmir emalatxanası kimi fəaliyyətə başladı. 
              İllər ərzində müştərilərimizin etibarını qazanaraq Bakının ən tanınmış PC və laptop 
              təmir mərkəzlərindən birinə çevrilmişik.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Bugün 500+ müştərimiz var və hər gün yeni texnologiyalar öyrənərək xidmət 
              keyfiyyətimizi artırırıq. Məqsədimiz həm ev istifadəçiləri, həm də korporativ 
              müştərilər üçün ən etibarlı texniki dəstək təqdim etməkdir.
            </p>
            
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">10+</div>
                <div className="text-sm text-gray-600">İl Təcrübə</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">500+</div>
                <div className="text-sm text-gray-600">Təmir edilmiş cihaz</div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-gray-900">
              Bizim Dəyərlərimiz
            </h3>
            <div className="space-y-4">
              {values.map((value, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="bg-gray-50 rounded-full p-3 flex-shrink-0">
                    {value.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">{value.title}</h4>
                    <p className="text-gray-600 text-sm">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl shadow-xl p-8 text-white">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold mb-4">Niyə Bizi Seçməlisiniz?</h3>
            <p className="text-blue-100 max-w-2xl mx-auto">
              Bizim üstünlüklərimiz və fərqləndirici xidmətlərimiz
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <CheckCircle className="h-12 w-12 text-blue-200 mx-auto mb-4" />
              <h4 className="font-semibold text-white mb-2">Orijinal Hissələr</h4>
              <p className="text-blue-100 text-sm">
                Yalnız orijinal və keyfiyyətli ehtiyat hissələrindən istifadə edirik
              </p>
            </div>
            
            <div className="text-center">
              <CheckCircle className="h-12 w-12 text-blue-200 mx-auto mb-4" />
              <h4 className="font-semibold text-white mb-2">Şəffaf Qiymət</h4>
              <p className="text-blue-100 text-sm">
                Əlavə və gizli ödənişlər yoxdur, qiymətlər əvvəlcədən bildirilir
              </p>
            </div>
            
            <div className="text-center">
              <CheckCircle className="h-12 w-12 text-blue-200 mx-auto mb-4" />
              <h4 className="font-semibold text-white mb-2">Texniki Dəstək</h4>
              <p className="text-blue-100 text-sm">
                Təmirdən sonra da texniki dəstək və məsləhət xidməti təqdim edirik
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};