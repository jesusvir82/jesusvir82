// Mock data for the repair service website

export const mockData = {
  // Company Info
  company: {
    name: "repeon",
    phone: "+994 12 345 67 89",
    email: "info@repeon.az",
    address: "Nizami küçəsi 123, Bakı, Azərbaycan",
    workingHours: "Bazar ertəsi - Şənbə: 09:00 - 19:00"
  },

  // Services data
  services: [
    {
      id: 1,
      name: "PC Təmiri",
      category: "desktop",
      description: "Masaüstü kompüterlər üçün tam təmir xidməti",
      basePrice: 25,
      duration: "2-4 saat"
    },
    {
      id: 2,
      name: "Laptop Təmiri",
      category: "laptop", 
      description: "Bütün marka laptoplar üçün peşəkar təmir",
      basePrice: 30,
      duration: "4-8 saat"
    },
    {
      id: 3,
      name: "Virus Təmizlənməsi",
      category: "software",
      description: "Tam antivirus və təhlükəsizlik xidməti",
      basePrice: 15,
      duration: "1-2 saat"
    }
  ],

  // Pricing data
  pricing: [
    {
      category: "Diaqnostika",
      services: [
        { name: "Ümumi diaqnostika", price: "10 AZN", duration: "30 dəq" },
        { name: "Hardware test", price: "15 AZN", duration: "1 saat" },
        { name: "Performans analizi", price: "20 AZN", duration: "1 saat" }
      ]
    },
    {
      category: "Software Xidmətləri", 
      services: [
        { name: "Windows quraşdırılması", price: "25 AZN", duration: "2 saat" },
        { name: "Virus təmizlənməsi", price: "15 AZN", duration: "1 saat" },
        { name: "Driver yenilənməsi", price: "10 AZN", duration: "30 dəq" },
        { name: "Proqram quraşdırılması", price: "5 AZN", duration: "15 dəq" }
      ]
    },
    {
      category: "Hardware Təmiri",
      services: [
        { name: "RAM dəyişimi", price: "20 AZN + hissə", duration: "30 dəq" },
        { name: "Hard disk dəyişimi", price: "25 AZN + hissə", duration: "1 saat" },
        { name: "Ekran təmiri", price: "50 AZN + hissə", duration: "3 saat" },
        { name: "Klaviatura dəyişimi", price: "40 AZN + hissə", duration: "2 saat" },
        { name: "Batareya dəyişimi", price: "30 AZN + hissə", duration: "1 saat" }
      ]
    }
  ],

  // Testimonials
  testimonials: [
    {
      id: 1,
      name: "Əli Məmmədov",
      rating: 5,
      comment: "Çox peşəkar xidmət! Laptopum sürətli və keyfiyyətli təmir olundu. Təşəkkür edirəm!",
      service: "Laptop təmiri",
      date: "2024-01-15"
    },
    {
      id: 2,
      name: "Leyla Həsənova", 
      rating: 5,
      comment: "Kompüterimin virus problemi tamamilə həll olundu. Qiymət də çox münasibdir.",
      service: "Virus təmizlənməsi",
      date: "2024-01-10"
    },
    {
      id: 3,
      name: "Rəşad Quliyev",
      rating: 5, 
      comment: "Sürətli xidmət və zəmanətli iş. Repeon komandası əla işləyir!",
      service: "Hardware dəyişimi",
      date: "2024-01-08"
    },
    {
      id: 4,
      name: "Nigar Əliyeva",
      rating: 5,
      comment: "Laptopumun ekranı dəyişdirildi, indi yeni kimi işləyir. Çox razıyam!",
      service: "Ekran dəyişimi", 
      date: "2024-01-05"
    }
  ],

  // FAQ
  faq: [
    {
      question: "Təmir üçün nə qədər vaxt lazımdır?",
      answer: "Problem növündən asılı olaraq 1 saatdan 3 günə qədər vaxt tələb oluna bilər. Diaqnostikadan sonra dəqiq vaxt bildiririk."
    },
    {
      question: "Zəmanət verirsizmi?",
      answer: "Bəli, bütün təmir işlərimizə 6 ay zəmanət veririk. Hardware dəyişimlərinə 1 il zəmanət tətbiq olunur."
    },
    {
      question: "Hansı marka cihazları təmir edirsiniz?", 
      answer: "Biz bütün markaların PC və laptoplarını təmir edirik: HP, Dell, Lenovo, Asus, Acer, Apple və s."
    },
    {
      question: "Evə gəlmə xidmətiniz varmı?",
      answer: "Bəli, Bakı şəhəri ərazisində evə gəlmə xidməti təqdim edirik. Əlavə xidmət haqqı 10 AZN-dir."
    }
  ],

  // Contact form submissions (mock storage)
  contactSubmissions: [],
  appointmentBookings: []
};