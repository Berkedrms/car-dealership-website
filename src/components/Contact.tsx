import React from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, Calendar, Headphones } from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Showroom'umuzu Ziyaret Edin",
      details: [
        "Bağdat Caddesi No: 123",
        "Kadıköy, İstanbul 34710",
        "Türkiye"
      ],
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Phone,
      title: "Bugün Bizi Arayın",
      details: [
        "Satış: (0212) 555-0123",
        "Servis: (0212) 555-0124",
        "Yedek Parça: (0212) 555-0125"
      ],
      color: "from-green-500 to-green-600"
    },
    {
      icon: Mail,
      title: "E-posta Gönderin",
      details: [
        "satis@luksoto.com",
        "servis@luksoto.com",
        "bilgi@luksoto.com"
      ],
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: Clock,
      title: "Çalışma Saatleri",
      details: [
        "Pazartesi - Cuma: 09:00 - 20:00",
        "Cumartesi: 09:00 - 18:00",
        "Pazar: 11:00 - 17:00"
      ],
      color: "from-orange-500 to-red-500"
    }
  ];

  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-purple-500 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full px-6 py-2 mb-6">
            <MessageCircle className="h-5 w-5 text-blue-600" />
            <span className="text-blue-800 font-semibold text-sm">İLETİŞİM</span>
          </div>
          <h2 className="text-5xl sm:text-6xl font-black bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent mb-8">
            İletişim
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Showroom'umuzu ziyaret edin, bizi arayın veya bize mesaj gönderin. Ekibimiz mükemmel 
            aracınızı bulmanıza yardımcı olmaya ve sorularınızı yanıtlamaya hazır.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Contact Information */}
          <div>
            <h3 className="text-3xl font-black text-gray-900 mb-10">İletişime Geçin</h3>
            
            <div className="space-y-10">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-start space-x-6 group hover:transform hover:scale-105 transition-all duration-300">
                  <div className="flex-shrink-0">
                    <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${info.color} text-white rounded-2xl shadow-lg group-hover:shadow-2xl transition-all duration-300 transform group-hover:scale-110 group-hover:rotate-6`}>
                      <info.icon className="h-8 w-8" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-black text-gray-900 mb-3 group-hover:text-blue-700 transition-colors duration-300">{info.title}</h4>
                    <div className="space-y-2">
                      {info.details.map((detail, detailIndex) => (
                        <p key={detailIndex} className="text-gray-600 font-medium">{detail}</p>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Map Placeholder */}
            <div className="mt-12 bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl h-72 flex items-center justify-center shadow-xl border-4 border-white hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <MapPin className="h-8 w-8 text-white" />
                </div>
                <p className="text-gray-600 font-bold text-lg mb-2">Interaktif Harita</p>
                <p className="text-gray-500 font-medium">Bağdat Caddesi No: 123, Kadıköy, İstanbul</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-10 border border-white/50">
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                <Send className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-3xl font-black text-gray-900">Bize Mesaj Gönderin</h3>
            </div>
            
            <form className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-bold text-gray-700 mb-3">
                    Ad *
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    required
                    className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 font-medium hover:border-blue-300"
                    placeholder="Ahmet"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-bold text-gray-700 mb-3">
                    Soyad *
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    required
                    className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 font-medium hover:border-blue-300"
                    placeholder="Yılmaz"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-3">
                  E-posta Adresi *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 font-medium hover:border-blue-300"
                  placeholder="ahmet.yilmaz@ornek.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-bold text-gray-700 mb-3">
                  Telefon Numarası
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 font-medium hover:border-blue-300"
                  placeholder="(0212) 555-0123"
                />
              </div>

              <div>
                <label htmlFor="interest" className="block text-sm font-bold text-gray-700 mb-3">
                  İlgilendiğim Konu
                </label>
                <select
                  id="interest"
                  name="interest"
                  className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 font-medium hover:border-blue-300"
                >
                  <option value="">Bir seçenek seçin</option>
                  <option value="buying">Araç Satın Alma</option>
                  <option value="selling">Araç Satma/Takas</option>
                  <option value="financing">Finansman Seçenekleri</option>
                  <option value="service">Servis ve Bakım</option>
                  <option value="other">Diğer</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-bold text-gray-700 mb-3">
                  Mesaj *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 resize-none font-medium hover:border-blue-300"
                  placeholder="Otomotiv ihtiyaçlarınız hakkında bize bilgi verin..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 text-white py-5 rounded-2xl text-xl font-bold hover:from-blue-700 hover:via-purple-700 hover:to-blue-800 transition-all duration-500 transform hover:scale-105 flex items-center justify-center space-x-3 shadow-xl hover:shadow-2xl"
              >
                <span>Mesaj Gönder</span>
                <Send className="h-6 w-6" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;