import React from 'react';
import { Award, Shield, Users, Clock, Sparkles, Trophy, Target, Zap } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: Trophy,
      title: "Premium Kalite",
      description: "Her araç, en yüksek kalite ve performans standartlarını sağlamak için titiz bir incelemeden geçer.",
      color: "from-yellow-500 to-orange-500"
    },
    {
      icon: Shield,
      title: "Garanti Koruması",
      description: "Size tam bir gönül rahatlığı sağlayacak kapsamlı garanti kapsamı ve koruma planları.",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Users,
      title: "Uzman Ekip",
      description: "Bilgili satış ekibimiz, ihtiyaçlarınıza uygun mükemmel aracı bulmanıza yardımcı olmaya kendini adamıştır.",
      color: "from-blue-500 to-purple-500"
    },
    {
      icon: Zap,
      title: "Hızlı Hizmet",
      description: "İncelemeden finansmana kadar hızlı ve verimli hizmet, sizi hızla yola çıkarır.",
      color: "from-red-500 to-pink-500"
    }
  ];

  return (
    <section id="about" className="py-24 bg-gradient-to-br from-white via-blue-50 to-purple-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-32 left-20 w-64 h-64 bg-blue-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-32 right-20 w-80 h-80 bg-purple-500 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Content */}
          <div>
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full px-6 py-2 mb-6">
              <Sparkles className="h-5 w-5 text-blue-600" />
              <span className="text-blue-800 font-semibold text-sm">HAKKIMIZDA</span>
            </div>
            <h2 className="text-5xl sm:text-6xl font-black bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent mb-8">
              LüksOto Hakkında
            </h2>
            <p className="text-xl text-gray-700 mb-8 leading-relaxed font-medium">
              15 yılı aşkın süredir LüksOto, lüks ve performans araçları için önde gelen destinasyon olmuştur. 
              Olağanüstü müşteri hizmeti ve rekabetçi fiyatlarla desteklenen yüksek kaliteli araçların 
              istisnai seçkisiyle gurur duyuyoruz.
            </p>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              Taahhüdümüz sadece araba satmaktan öte. Müşterilerimizle kalıcı ilişkiler kuruyoruz, 
              sürekli destek, bakım hizmetleri sağlıyoruz ve her satın alımda tam memnuniyetinizi garanti ediyoruz.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 mb-10">
              <div className="text-center p-6 bg-gradient-to-br from-blue-50 via-blue-100 to-purple-100 rounded-2xl border border-blue-200 hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                <div className="text-4xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-3">5,000+</div>
                <div className="text-gray-700 font-bold">Satılan Araç</div>
              </div>
              <div className="text-center p-6 bg-gradient-to-br from-purple-50 via-purple-100 to-pink-100 rounded-2xl border border-purple-200 hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                <div className="text-4xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-3">98%</div>
                <div className="text-gray-700 font-bold">Müşteri Memnuniyeti</div>
              </div>
            </div>

            <button className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 text-white px-10 py-5 rounded-2xl text-lg font-bold hover:from-blue-700 hover:via-purple-700 hover:to-blue-800 transition-all duration-500 transform hover:scale-110 shadow-xl hover:shadow-2xl border border-white/20">
              Hakkımızda Daha Fazla Bilgi
            </button>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 rounded-3xl blur-2xl opacity-20"></div>
            <img
              src="https://images.pexels.com/photos/1007410/pexels-photo-1007410.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Modern araba galerisi showroom"
              className="relative w-full h-96 object-cover rounded-3xl shadow-2xl border-4 border-white"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent rounded-3xl"></div>
            
            {/* Floating elements */}
            <div className="absolute -top-6 -right-6 w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg animate-bounce">
              <Award className="h-6 w-6 text-white" />
            </div>
            <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg animate-pulse">
              <Target className="h-8 w-8 text-white" />
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mt-24">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {features.map((feature, index) => (
              <div key={index} className="text-center group hover:transform hover:scale-105 transition-all duration-500">
                <div className={`inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r ${feature.color} text-white rounded-2xl mb-6 group-hover:shadow-2xl transition-all duration-500 transform group-hover:scale-110 group-hover:rotate-6`}>
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-4 group-hover:text-blue-700 transition-colors duration-300">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed font-medium">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;