import React from 'react';
import { Wrench, CreditCard, FileText, Headphones, Car, Shield } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Car,
      title: "Araç Satışı",
      description: "En iyi markalardan yeni ve sertifikalı ikinci el lüks araçların geniş envanterini inceleyin.",
      features: ["Yeni Araçlar", "Sertifikalı İkinci El", "Takas Değerlendirmesi", "Araç Geçmiş Raporları"]
    },
    {
      icon: CreditCard,
      title: "Finansman Çözümleri",
      description: "Bütçenize ve ihtiyaçlarınıza uygun rekabetçi finansman seçenekleri ve kiralama programları.",
      features: ["Otomobil Kredileri", "Kiralama Programları", "Kötü Kredi Finansmanı", "Ödeme Hesaplayıcısı"]
    },
    {
      icon: Wrench,
      title: "Servis ve Bakım",
      description: "Sertifikalı teknisyenler ve orijinal parçalarla profesyonel servis merkezi.",
      features: ["Yağ Değişimi", "Fren Servisi", "Motor Tanılaması", "Lastik Hizmetleri"]
    },
    {
      icon: Shield,
      title: "Genişletilmiş Garantiler",
      description: "Yatırımınızı üretici kapsamının ötesinde koruyacak kapsamlı garanti paketleri.",
      features: ["Güç Aktarma Kapsamı", "Tampon-Tampon", "Yol Yardımı", "Kiralık Araç Kapsamı"]
    },
    {
      icon: FileText,
      title: "Dokümantasyon",
      description: "Tüm evrak işleri, kayıt ve tapu devir işlemlerinin eksiksiz yürütülmesi.",
      features: ["Tapu İşlemleri", "Kayıt", "Sigorta Yardımı", "Trafik Hizmetleri"]
    },
    {
      icon: Headphones,
      title: "Müşteri Desteği",
      description: "Tüm otomotiv ihtiyaçlarınızda yardımcı olmak için özel müşteri hizmetleri ekibi.",
      features: ["7/24 Destek", "Teknik Yardım", "Randevu Planlama", "Takip Bakımı"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Hizmetlerimiz
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Araç satışından sürekli bakıma kadar, sahiplik deneyiminiz boyunca tam memnuniyetinizi 
            sağlamak için kapsamlı otomotiv hizmetleri sunuyoruz.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg mr-4">
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{service.title}</h3>
              </div>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>
              
              <ul className="space-y-3">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3 flex-shrink-0"></div>
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button className="w-full mt-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 transform hover:scale-105 font-semibold">
                Daha Fazla Bilgi
              </button>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 sm:p-12">
            <h3 className="text-3xl font-bold text-white mb-4">
              Başlamaya Hazır mısınız?
            </h3>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Bir danışmanlık randevusu almak veya hizmetlerimiz hakkında daha fazla bilgi edinmek için bugün ekibimizle iletişime geçin.
            </p>
            <button className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-50 transition-all duration-300 transform hover:scale-105">
              Randevu Al
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;