import React from 'react';
import { Fuel, Settings, Users, Heart, Zap, Shield, Star } from 'lucide-react';

const FeaturedVehicles = () => {
  const vehicles = [
    {
      id: 1,
      name: "BMW M4 Competition",
      year: 2024,
      price: "₺2,850,000",
      image: "https://images.pexels.com/photos/892522/pexels-photo-892522.jpeg?auto=compress&cs=tinysrgb&w=800",
      specs: {
        fuel: "Premium",
        transmission: "Otomatik",
        seats: 4
      },
      badge: "Yeni Geliş"
    },
    {
      id: 2,
      name: "Audi RS6 Avant",
      year: 2023,
      price: "₺4,280,000",
      image: "https://images.pexels.com/photos/3764984/pexels-photo-3764984.jpeg?auto=compress&cs=tinysrgb&w=800",
      specs: {
        fuel: "Premium",
        transmission: "Otomatik",
        seats: 5
      },
      badge: "En Çok Satan"
    },
    {
      id: 3,
      name: "Mercedes-AMG GT",
      year: 2024,
      price: "₺4,870,000",
      image: "https://images.pexels.com/photos/2920064/pexels-photo-2920064.jpeg?auto=compress&cs=tinysrgb&w=800",
      specs: {
        fuel: "Premium",
        transmission: "Otomatik",
        seats: 2
      },
      badge: "Premium"
    }
  ];

  return (
    <section id="inventory" className="py-24 bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full px-6 py-2 mb-6">
            <Star className="h-5 w-5 text-blue-600" />
            <span className="text-blue-800 font-semibold text-sm">PREMIUM KOLEKSİYON</span>
          </div>
          <h2 className="text-5xl sm:text-6xl font-black bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent mb-8">
            Öne Çıkan Araçlar
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Kalite ve performans açısından incelenmiş premium araçlarımızın özenle seçilmiş koleksiyonunu keşfedin.
          </p>
        </div>

        {/* Vehicle Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-16">
          {vehicles.map((vehicle) => (
            <div key={vehicle.id} className="group bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-4 hover:rotate-1 border border-white/50">
              {/* Image Container */}
              <div className="relative overflow-hidden rounded-t-3xl">
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="w-full h-72 object-cover group-hover:scale-125 transition-transform duration-1000"
                />
                
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Badge */}
                <div className="absolute top-6 left-6">
                  <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg backdrop-blur-sm border border-white/20">
                    {vehicle.badge}
                  </span>
                </div>

                {/* Heart Icon */}
                <button className="absolute top-6 right-6 p-3 bg-white/90 backdrop-blur-md rounded-full hover:bg-red-50 transition-all duration-300 transform hover:scale-110 shadow-lg group/heart">
                  <Heart className="h-6 w-6 text-gray-600 group-hover/heart:text-red-500 group-hover/heart:fill-red-500 transition-all duration-300" />
                </button>
                
                {/* Premium indicator */}
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="flex items-center space-x-1 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
                    <Shield className="h-4 w-4 text-green-600" />
                    <span className="text-xs font-semibold text-green-700">Sertifikalı</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-black text-gray-900 mb-2 group-hover:text-blue-700 transition-colors duration-300">
                      {vehicle.name}
                    </h3>
                    <p className="text-gray-500 font-medium">{vehicle.year}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">{vehicle.price}</p>
                  </div>
                </div>

                {/* Specs */}
                <div className="flex justify-between items-center mb-8 text-sm">
                  <div className="flex items-center space-x-2 bg-blue-50 px-3 py-2 rounded-full">
                    <Fuel className="h-4 w-4 text-blue-600" />
                    <span className="text-blue-700 font-medium">{vehicle.specs.fuel}</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-purple-50 px-3 py-2 rounded-full">
                    <Settings className="h-4 w-4 text-purple-600" />
                    <span className="text-purple-700 font-medium">{vehicle.specs.transmission}</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-green-50 px-3 py-2 rounded-full">
                    <Users className="h-4 w-4 text-green-600" />
                    <span className="text-green-700 font-medium">{vehicle.specs.seats} Kişi</span>
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex space-x-4">
                  <button className="flex-1 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 text-white py-4 rounded-xl hover:from-blue-700 hover:via-purple-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-105 font-bold shadow-lg hover:shadow-xl">
                    Detayları Gör
                  </button>
                  <button className="flex-1 border-2 border-blue-600 text-blue-600 py-4 rounded-xl hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 hover:text-white transition-all duration-300 font-bold transform hover:scale-105">
                    Test Sürüşü
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <button className="bg-gradient-to-r from-gray-800 via-blue-900 to-purple-900 text-white px-12 py-5 rounded-2xl text-xl font-bold hover:from-gray-900 hover:via-blue-800 hover:to-purple-800 transition-all duration-500 transform hover:scale-110 hover:shadow-2xl shadow-xl border border-white/20">
            Tüm Araçları Görüntüle
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedVehicles;