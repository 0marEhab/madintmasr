import React from 'react';

export const compoundsData = [
  {
    id: 'taj-city',
    introTitle: 'كمبوند تاج سيتي',
    introDescription: 'يُعد كمبوند تاج سيتي واحدًا من أبرز المشروعات السكنية المتكاملة في القاهرة الجديدة، حيث يتمتع بموقع استثنائي أمام فندق JW Marriott مباشرة وعلى طريق السويس',
    introLogo: (
      <img src="/tajcitylogo.webp" alt="Taj City" className="h-20 md:h-28 w-auto object-contain" />
    ),
    locationTitle: 'موقع كمبوند Taj City',
    locationImage: '/taj city/imageye___-_imgi_75_taj-2.jpg',
    locationDescription: 'يتميز تاج سيتي بسهولة الوصول إلى مختلف أنحاء القاهرة بفضل موقعه الحيوي',
    locationPoints: [
      'يقع مباشرة على طريق السويس.',
      'يطل على فندق JW Marriott.',
      'يبعد 5 دقائق عن التسعين.',
      '5 دقائق عن المطار.',
      'يقترب من الطريق الدائري.',
      '10 دقائق لمدينة نصر ومصر الجديدة.',
      'قريب من وسط القاهرة والمعادي.'
    ],
    detailsFeaturesTitle: 'خدمات ومميزات الكمبوند',
    detailsFeaturesImage: '/taj city/imageye___-_imgi_63_3-1.webp',
    detailsFeaturesList: [
      "مؤسسات تعليمية",
      "مراكز تجارية",
      "عيادات طبية",
      "جراجات خاصة",
      "مسارات رياضية",
      "منطقة ألعاب للأطفال",
      "مطاعم وكافيهات",
      "نادي رياضي",
      "جيم",
      "سبا",
      "مساحات خضراء",
      "بحيرات صناعية"
    ],
    galleryImages: [
      "/taj city/imageye___-_imgi_60_2-1.webp",
      "/taj city/imageye___-_imgi_63_3-1.webp", 
      "/taj city/imageye___-_imgi_77_Banner20Desktop20122092024170758.webp"
    ]
  },
  {
    id: 'talala',
    introTitle: 'TALALA New Heliopolis',
    introDescription: 'أحدث مشروعات مدينة مصر يقدم مفهومًا عصريًا للحياة السكنية في قلب هليوبوليس الجديدة',
    introLogo: null,
    locationTitle: 'موقع TALALA New Heliopolis',
    locationImage: '/talala/1.webp',
    locationDescription: 'يقع المشروع في قلب هليوبوليس الجديدة بالقرب من أهم المحاور والخدمات:',
    locationPoints: [
      'الطريق الدائري الأوسطي.',
      'محور محمد نجيب.',
      'التجمع الخامس.',
      'شارع التسعين والجولدن سكوير.',
      'مطار القاهرة الدولي.',
      'مدينتي والرحاب.',
      'الجامعة الأمريكية.',
      'طريق السويس.'
    ],
    detailsFeaturesTitle: 'خدمات ومميزات TALALA',
    detailsFeaturesImage: '/talala/2.webp',
    detailsFeaturesList: [
      "تصميمات معمارية راقية",
      "مساحات متنوعة",
      "خدمات متكاملة",
      "أنظمة سداد مرنة",
      "موقع استراتيجي",
      "جودة البناء"
    ],
    galleryImages: ["/talala/1.webp", "/talala/2.webp"]
  },
  {
    id: 'elm-tree-park',
    introTitle: 'Elm Tree Park',
    introDescription: 'أول مجتمع سكني مستوحى من الحياة الجامعية في مصر — مستوحى من أجواء كامبريدج وبوسطن',
    introLogo: null,
    locationTitle: 'موقع Elm Tree Park',
    locationImage: '/elm/1.jpg',
    locationDescription: 'يقع المشروع داخل كمبوند سراي القاهرة الجديدة في موقع استراتيجي بالقرب من أهم الطرق والمحاور:',
    locationPoints: [
      'مدينتي.',
      'محور الأمل.',
      'الطريق الدائري.',
      'العاصمة الإدارية الجديدة.',
      'نيو كابيتال جاردنز بالم هيلز.',
      'الجامعة الأمريكية.',
      'طريق السويس.'
    ],
    detailsFeaturesTitle: 'خدمات ومميزات Elm Tree Park',
    detailsFeaturesImage: '/elm/2.jpg',
    detailsFeaturesList: [
      "مساحات خضراء واسعة",
      "تصميمات حديثة",
      "خطط سداد مرنة",
      "أجواء هادئة مستوحاة من الجامعات",
      "طبيعة وهدوء",
      "حياة عصرية"
    ],
    galleryImages: ["/sarai/1.webp", "/sarai/2.webp", "/sarai/3.png", "/sarai/4.webp"]
  },
  {
    id: 'the-butterfly',
    introTitle: 'The Butterfly',
    introDescription: 'مجتمع فلل فاخر يجمع بين الخصوصية والطبيعة في قلب مدينة المستقبل',
    introLogo: (
      <img src="/butterflylogo.webp" alt="The Butterfly" className="h-20 md:h-28 w-auto object-contain" />
    ),
    locationTitle: 'موقع The Butterfly',
    locationImage: '/the butterfly/1.webp',
    locationDescription: 'يقع المشروع في قلب مدينة المستقبل مباشرة أمام محور الأمل بالقرب من:',
    locationPoints: [
      'العاصمة الإدارية الجديدة.',
      'القاهرة الجديدة.',
      'التجمع الخامس.',
      'مدينتي والرحاب.',
      'كمبوند سراي.',
      'طريق السويس والطريق الدائري.',
      'الجامعة الأمريكية.',
      'مطار القاهرة الدولي.'
    ],
    detailsFeaturesTitle: 'مميزات The Butterfly',
    detailsFeaturesImage: '/the butterfly/2.webp',
    detailsFeaturesList: [
      "فلل مستقلة",
      "تاون هاوس",
      "تصميمات عصرية",
      "مجتمع منخفض الكثافة",
      "مساحات خضراء واسعة",
      "أنظمة سداد مرنة تصل إلى 8 سنوات"
    ],
    galleryImages: ["/the butterfly/1.webp", "/the butterfly/2.webp", "/the butterfly/3.webp"]
  },
  {
    id: 'sarai-new-cairo',
    introTitle: 'Sarai New Cairo',
    introDescription: 'مجتمع متكامل يجمع بين الطبيعة والحياة العصرية. يعد Sarai New Cairo أحد أبرز مشروعات مدينة مصر بالقاهرة الجديدة، حيث يجمع بين التصميم العصري، والمساحات الخضراء الواسعة، والخدمات المتكاملة، ليقدم تجربة سكنية متوازنة تناسب مختلف أنماط الحياة.',
    introLogo: (
      <img src="/sarailogo.webp" alt="Sarai" className="h-20 md:h-28 w-auto object-contain" />
    ),
    locationTitle: 'موقع كمبوند Sarai',
    locationImage: '/sarai/3.png',
    locationDescription: 'يمتاز المشروع بموقع استراتيجي قريب من العاصمة الإدارية الجديدة، مع سهولة الوصول إلى أهم الطرق والمحاور الرئيسية. يقع المشروع على محور الأمل في قلب القاهرة الجديدة، بالقرب من أهم الوجهات الحيوية:',
    locationPoints: [
      'الطريق الدائري.',
      'العاصمة الإدارية الجديدة.',
      'الجامعة الأمريكية.',
      'مطار القاهرة الدولي.',
      'طريق السويس.'
    ],
    detailsFeaturesTitle: 'الخدمات والمرافق',
    detailsFeaturesImage: '/sarai/2.webp',
    detailsFeaturesList: [
      "نادي رياضي متكامل",
      "نادي صحي وجيم",
      "مناطق ترفيهية للأطفال",
      "مساحات خضراء ولاندسكيب",
      "بحيرات صناعية",
      "مناطق تجارية",
      "مدارس وجامعات",
      "هايبر ماركت",
      "بنوك",
      "خدمات أمن وحراسة على مدار الساعة"
    ],
    galleryImages: ["/sarai/1.webp", "/sarai/2.webp", "/sarai/4.webp"]
  }
];
