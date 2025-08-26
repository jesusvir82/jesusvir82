import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Clock, Tag } from 'lucide-react';
import { mockData } from '../mock';

export const Pricing = () => {
  return (
    <section id="qiymetler" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Qiymət Cədvəli
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Şəffaf qiymətləndirmə və ədalətli xidmət haqqları. Diaqnostika və ya qiymət sorğusu üçün bizimlə əlaqə saxlayın.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {mockData.pricing.map((category, index) => (
            <Card 
              key={index}
              className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-0 shadow-lg"
            >
              <CardHeader className="text-center pb-6">
                <CardTitle className="text-2xl text-gray-900 mb-2">{category.category}</CardTitle>
                <CardDescription className="text-gray-600">
                  {category.category === 'Diaqnostika' && 'Problemin təyin edilməsi'}
                  {category.category === 'Software Xidmətləri' && 'Proqram təminatı işləri'}
                  {category.category === 'Hardware Təmiri' && 'Fiziki hissələrin təmiri'}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {category.services.map((service, serviceIndex) => (
                  <div 
                    key={serviceIndex} 
                    className="flex items-center justify-between p-4 bg-white rounded-lg border hover:border-blue-200 transition-colors"
                  >
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900 mb-1">{service.name}</h4>
                      <div className="flex items-center text-sm text-gray-500">
                        <Clock className="h-4 w-4 mr-1" />
                        <span>{service.duration}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge 
                        variant="secondary" 
                        className="bg-blue-100 text-blue-800 font-semibold px-3 py-1"
                      >
                        {service.price}
                      </Badge>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-green-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Tag className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Pulsuz Diaqnostika</h3>
                <p className="text-sm text-gray-600">Təmir etdirdiyiniz təqdirdə diaqnostika pulsuz</p>
              </div>
              
              <div className="text-center">
                <div className="bg-blue-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Clock className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">6 Ay Zəmanət</h3>
                <p className="text-sm text-gray-600">Bütün təmir işlərinə 6 ay zəmanət</p>
              </div>
              
              <div className="text-center">
                <div className="bg-purple-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Tag className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Endirim Sistemi</h3>
                <p className="text-sm text-gray-600">Daimi müştərilərə xüsusi endirim</p>
              </div>
            </div>
          </div>

          <div className="mt-8 text-sm text-gray-600">
            <p>* Qiymətlər təxminidir və problemin mürəkkəbliyindən asılı olaraq dəyişə bilər</p>
            <p>* Hardware hissələrinin qiyməti ayrıca hesablanır</p>
          </div>
        </div>
      </div>
    </section>
  );
};