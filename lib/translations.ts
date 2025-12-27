export type Language = 'en' | 'fr' | 'ru'

export const translations = {
  en: {
    // Header
    header: {
      product: 'Product',
      mixer: 'Try It',
      about: 'About',
      faq: 'FAQ',
      cart: 'Cart'
    },
    // Hero
    hero: {
      badge: 'Premium Collection',
      title: 'Adaptive System',
      subtitle: 'Personalized skincare formula that you create yourself. Adapts to your skin\'s needs every day.',
      price: '159 €',
      priceLabel: 'full set',
      shipping: 'Free shipping on orders over 50€',
      addToCart: 'Add to Cart',
      learnMore: 'Learn More',
      trustPoints: {
        hypoallergenic: 'Hypoallergenic',
        madeInKorea: 'Made in Korea',
        returnPolicy: 'Minimal ingredients'
      }
    },
    // Product Description
    productDescription: {
      text1: 'LK-cosmetics Adaptive System — a modular skincare system designed for daily personalization.',
      text2: 'You mix the cream base and active boosters, creating a formula that responds to your skin\'s needs here and now.',
      text3: 'The system is suitable for all skin types and daily use.'
    },
    // Short Video
    shortVideo: {
      title: 'Adaptive Skincare System',
      description: 'A short video about how the system works and how to create a personalized formula.'
    },
    // Boosters
    boosters: {
      badge: 'Active Boosters',
      title: 'Active Boosters',
      description: 'Two powerful concentrates for personalizing your skincare. Mix with Cream Base to create the perfect formula.',
      hydraCollagen: {
        name: 'Hydra Collagen Booster',
        description: 'Concentrated hydration with collagen complex and hyaluronic acid for deep skin nourishment.',
        benefits: {
          title: 'Benefits:',
          item1: 'Deep hydration',
          item2: 'Improved elasticity',
          item3: 'Skin barrier restoration'
        }
      },
      energyGlow: {
        name: 'Energy & Glow Booster',
        description: 'Radiance activator with antioxidants and gentle enzymes for fresh tone and healthy glow.',
        benefits: {
          title: 'Benefits:',
          item1: 'Skin radiance',
          item2: 'Tone evening',
          item3: 'Antioxidant protection'
        }
      }
    },
    // Cream Ingredients
    creamIngredients: {
      badge: 'Cream Base',
      title: 'Cream Base & Ingredients',
      description: 'Hypoallergenic base with active ingredients that enhance the action of boosters.',
      creamBase: 'Cream Base',
      creamBaseLabel: 'Mixing base',
      keyIngredients: 'Key Ingredients',
      visualPresentation: 'Visual Presentation of Ingredients',
      ingredient1: {
        description: 'Deep hydration and moisture retention in the skin'
      },
      ingredient2: {
        description: 'Restoration of the skin’s protective barrier'
      },
      ingredient3: {
        description: 'Stimulation of collagen production'
      },
      ingredient4: {
        description: 'Improvement of skin tone and texture'
      },
      ingredient5: {
        description: 'Nourishment and softening without comedogenicity'
      }
    },
    // Cream Mixer
    creamMixer: {
      badge: 'Interactive Mixer',
      title: 'Combine Cream Base with Boosters',
      description: 'Select up to two boosters to see how they work together with the cream base.',
      creamBase: 'Cream Base',
      creamBaseLabel: 'Mixing base',
      clickToMix: 'Select up to two boosters',
      startMix: 'Start Mixing',
      mixed: 'Mixed',
      resultTitle: 'What this combination does:',
      reset: 'Try another combination',
      instruction: 'Select one or two boosters, then start mixing.',
      combinations: {
        'hydra-collagen': 'Deep, long-lasting hydration and improved skin elasticity. Ideal when the skin feels dehydrated or tight.',
        'energy-glow': 'Visible glow and more even tone. Ideal when the skin looks dull or tired.',
        'energy-glow+hydra-collagen': 'Intensive hydration + glow: improves elasticity, evens tone and gives a fresh, healthy radiance.'
      }
    },
    // Skin Advisor
    skinAdvisor: {
      badge: 'Daily Skin Check',
      title: 'What Does Your Skin Need Today?',
      subtitle: 'Answer one simple question, and we will suggest how much cream and how many drops of each booster to use.',
      questionToday: 'How does your facial skin feel today?',
      options: {
        dry_tight: 'Dry, tight, a feeling of lack of comfort',
        dull_tired: 'Dull, tired, uneven tone',
        oily_shiny: 'Oily, shiny in the T-zone',
        normal_comfortable: 'Comfortable, normal, no particular problems',
        sensitive_irritated: 'Sensitive, easily irritated'
      },
      hint: 'Select one or several options that match today — you can change them every day.',
      cta: 'See my formula',
      resultTitle: 'Recommended dosage for today:',
      result: {
        base: 'Cream Base',
        hydra: 'Hydra Collagen Booster',
        energy: 'Energy & Glow Booster',
        baseAmount: 'About {{amount}} pea-sized amounts of Cream Base',
        drops: '{{count}} drops'
      },
      notes: {
        dry_tight: 'When the skin is dry and tight, we increase hydration: more Cream Base and more Hydra Collagen, a minimum of Energy & Glow.',
        dull_tired: 'For dull and tired skin, we boost radiance: more Energy & Glow and a light amount of Hydra Collagen.',
        oily_shiny: 'For oily or shiny skin, we use a light amount of Cream Base and more Energy & Glow for balanced radiance.',
        normal_comfortable: 'If the skin feels comfortable, we keep a balanced formula with both boosters in equal proportions.',
        sensitive_irritated: 'When the skin is sensitive or irritated, we focus on gentle hydration with Hydra Collagen and minimize active radiance booster.'
      },
      disclaimer: 'The recommendation is indicative and does not replace professional dermatological advice. Observe your skin and adjust the number of drops if necessary.'
    },
    // Trust Badges
      trustBadges: {
      title: 'Why Trust Us',
      subtitle: 'Quality and Safety Guarantees',
      items: {
        hypoallergenic: {
          title: 'Hypoallergenic',
          description: 'Dermatologist tested'
        },
        natural: {
          title: 'Natural Ingredients',
          description: 'Minimal synthetic components'
        },
        madeInKorea: {
          title: 'Made in Korea',
          description: 'High quality production'
        },
        science: {
          title: 'Science-Based',
          description: 'Clinically tested'
        },
        eco: {
          title: 'Eco-Friendly Packaging',
          description: 'Recyclable materials'
        },
        guarantee: {
          title: 'Quality Guarantee',
          description: 'Dermatologist tested, minimalist formulas'
        }
      }
    },
    // Benefits
    benefits: {
      title: 'What the Product Does',
      items: 'provides deep hydration, increases skin elasticity and firmness, improves tone and gives skin radiance, helps recover from stress and dryness, adapts to skin condition every day, minimal unnecessary ingredients, developed and produced in Korea'
    },
    // Product Card
    productCard: {
      badge: 'Product Details',
      name: 'LK-cosmetics Adaptive System',
      price: '159 €',
      priceLabel: 'full set',
      shipping: 'Free shipping on orders over 50€',
      whatItIs: 'What it is:',
      whatItIsText: 'Modular skincare system consisting of cream base and two active boosters.',
      whatItDoes: 'What it does:',
      whatItDoesText: 'Allows you to create an individual formula for daily skin needs. Hydrates, restores elasticity, gives radiance.',
      includes: 'Includes:',
      texture: 'Texture:',
      textureCream: 'Cream Base: light creamy texture',
      textureBoosters: 'Boosters: liquid concentrates',
      textureMixed: 'After mixing: soft creamy emulsion',
      suitableFor: 'Suitable for:',
      suitableForText: 'All skin types, including sensitive.',
      addToCart: 'Add to Cart',
      returnPolicy: 'Dermatologist tested',
      freeShipping: 'Free shipping'
    },
    // Use Directions
    useDirections: {
      title: 'How to Use / Use Directions',
      description: 'Simple process for creating a personalized skincare formula.',
      steps: {
        step1: {
          title: 'Cream Base',
          description: 'Apply a small amount of Cream Base to your palm or in a bowl.'
        },
        step2: {
          title: 'Add Boosters',
          description: 'Add 2-3 drops of one or two boosters (Hydra Collagen and/or Energy & Glow).'
        },
        step3: {
          title: 'Mix',
          description: 'Gently mix the ingredients until you get a uniform consistency.'
        },
        step4: {
          title: 'Apply',
          description: 'Apply the ready mixture to cleansed facial skin with light massage movements.'
        }
      },
      frequency: {
        title: 'Frequency of Use',
        text: 'Use morning and/or evening, after cleansing the skin.'
      },
      duration: {
        title: 'Duration of Use',
        text: 'The set lasts for 3-4 weeks with daily use.'
      }
    },
    // Guarantee
    guarantee: {
      badge: 'Guarantee',
      title: 'Quality Guarantee',
      description: 'We are confident in the quality of our product and focus on safety and efficiency.',
      items: {
        return: {
          title: 'Skin Compatibility',
          text: 'Tested on sensitive skin under dermatological control'
        },
        shipping: {
          title: 'Fast Delivery',
          text: 'Free shipping on orders over 50€'
        },
        safety: {
          title: 'Safety',
          text: 'Dermatologist tested, suitable for sensitive skin'
        }
      }
    },
    // Testimonials
    testimonials: {
      title: 'Testimonials',
      subtitle: 'What Our Customers Say',
      items: {
        item1: {
          text: 'The system really adapts to my skin. I live in Berlin and my skin often reacts to climate changes, but with this system I can adjust the formula every day to my current skin condition.',
          author: 'Anna K.',
          location: 'Berlin, Germany'
        },
        item2: {
          text: 'Results are visible after just one week. My skin is more hydrated and radiant, tone is more even. I love the very minimalist, “European” approach — no extras, only working formulas.',
          author: 'Maria L.',
          location: 'Paris, France'
        },
        item3: {
          text: 'Minimalist approach and maximum efficiency. I use the cream base with boosters in the evening, and my skin has become firmer and smoother. The formulas feel like pharmacy skincare from Europe.',
          author: 'Elena R.',
          location: 'Milan, Italy'
        },
        item4: {
          text: 'I have sensitive skin and a dry climate, I live in Astana. The booster system lets me increase hydration on the driest days without overloading the skin or causing irritation.',
          author: 'Aliya T.',
          location: 'Astana, Kazakhstan'
        },
        item5: {
          text: 'I work in an office in Tallinn, my skin gets tired from dry air and screens. I like that I can change booster proportions and get a fresher, more radiant look even at the end of the day.',
          author: 'Katrin O.',
          location: 'Tallinn, Estonia'
        },
      }
    },
    // FAQ
    faq: {
      title: 'FAQ',
      items: {
        item1: {
          question: 'Is the system suitable for sensitive skin?',
          answer: 'Yes. Cream Base is formulated as a hypoallergenic base with a minimal number of ingredients. The system is dermatologically tested and is suitable for all skin types, including sensitive skin.'
        },
        item2: {
          question: 'Can I use two boosters at the same time?',
          answer: 'Yes. Hydra Collagen and Energy & Glow can be mixed with Cream Base together or separately. We recommend starting with one booster to see how your skin reacts.'
        },
        item3: {
          question: 'How quickly will I see results?',
          answer: 'The first improvements are usually visible after 7–10 days of regular use. More pronounced effects appear after 2–3 weeks. Results depend on skin type and consistency of use.'
        },
        item4: {
          question: 'Can I apply the booster directly to the skin without the base?',
          answer: 'No. Booster formulas are highly concentrated and must be used only mixed with Cream Base. This ensures proper distribution of active ingredients and helps prevent possible irritation.'
        },
        item5: {
          question: 'Is the system suitable for both morning and evening routines?',
          answer: 'Yes. You can use the system both in the morning and in the evening. In the morning we recommend Energy & Glow Booster for a fresh glow, in the evening — Hydra Collagen Booster for recovery.'
        },
        item6: {
          question: 'Does the product contain fragrance?',
          answer: 'The formula is created with a minimalist approach and does not contain heavy perfume compositions. The light cosmetic scent quickly dissipates after application.'
        },
        item7: {
          question: 'Where is the product manufactured?',
          answer: 'The product is developed and manufactured in South Korea in accordance with strict quality standards. All ingredients undergo thorough quality control.'
        },
      }
    },
    // About Brand
    aboutBrand: {
      badge: 'About Brand',
      title: 'About LK-cosmetics Brand',
      text1: 'LK-cosmetics is a modern skincare brand based on the principles of adaptive cosmetology and a minimalist scientific approach.',
      text2: 'We create simple, effective and understandable products for daily use, combining Korean technologies with European quality standards.',
      text3: 'Each product is developed in collaboration with dermatologists and undergoes clinical trials to ensure maximum effectiveness and safety.',
      values: {
        science: {
          title: 'Scientific Approach',
          text: 'Each formula is based on clinical research and tested by dermatologists.'
        },
        minimalism: {
          title: 'Minimalism',
          text: 'Only necessary ingredients without unnecessary additives. Simplicity and effectiveness.'
        },
        transparency: {
          title: 'Transparency',
          text: 'Complete information about the composition and origin of each ingredient.'
        }
      }
    },
    // Cart Modal
    cart: {
      title: 'Cart',
      empty: 'Your cart is empty',
      continueShopping: 'Continue Shopping',
      total: 'Total',
      checkout: 'Proceed to Checkout',
      remove: 'Remove',
      decrease: 'Decrease quantity',
      increase: 'Increase quantity',
      close: 'Close'
    },
    // Checkout
    checkout: {
      title: 'Checkout',
      emptyCart: 'Your cart is empty',
      backToHome: 'Back to Home',
      contactInfo: 'Contact Information',
      firstName: 'First Name',
      lastName: 'Last Name',
      email: 'Email',
      phone: 'Phone',
      deliveryAddress: 'Delivery Address',
      country: 'Country',
      city: 'City',
      postalCode: 'Postal Code',
      address: 'Address',
      deliveryMethod: 'Delivery Method',
      selectDelivery: 'Select delivery method',
      standardDelivery: 'Standard Delivery (5-7 days)',
      expressDelivery: 'Express Delivery (2-3 days)',
      pickup: 'Pickup',
      paymentMethod: 'Payment Method',
      selectPayment: 'Select payment method',
      card: 'Credit Card',
      paypal: 'PayPal',
      bank: 'Bank Transfer',
      agreeTerms: 'I agree to the',
      terms: 'terms',
      and: 'and',
      privacy: 'privacy policy',
      submit: 'Confirm Order',
      processing: 'Processing...',
      yourOrder: 'Your Order',
      total: 'Total'
    },
    // Thank You
    thankYou: {
      title: 'Thank You! Your Order Has Been Received.',
      orderNumber: 'Order Number:',
      confirmation: 'We have sent an order confirmation to your email. You will receive a notification about the delivery status.',
      backToHome: 'Back to Home'
    },
    // Terms
    terms: {
      title: 'Terms of Use',
      intro1: 'These terms of use govern the use of the LK-cosmetics website and the purchase of products through our online store.',
      intro2: 'By using our site, you agree to these terms. If you do not agree with any of the terms, please do not use our site.',
      orders: 'Orders and Payment',
      ordersText: 'All orders are subject to acceptance and confirmation. We reserve the right to refuse to fulfill any order for any reason.',
      delivery: 'Delivery',
      deliveryText: 'Delivery times are approximate and may vary depending on your location and chosen delivery method.',
      backToHome: '← Back to Home'
    },
    // Privacy
    privacy: {
      title: 'Privacy Policy',
      intro: 'LK-cosmetics respects your privacy and is committed to protecting your personal data.',
      collection: 'Information Collection',
      collectionText: 'We collect information that you provide to us when placing an order, including name, email address, delivery address, and payment information.',
      usage: 'Information Usage',
      usageText: 'We use the collected information to process orders, communicate with you about your order, and improve our services.',
      protection: 'Data Protection',
      protectionText: 'We apply appropriate technical and organizational measures to protect your personal data from unauthorized access, alteration, disclosure, or destruction.',
      backToHome: '← Back to Home'
    },
    // Common
    common: {
      scroll: 'Scroll'
    },
    // Footer
    footer: {
      brand: 'LK-cosmetics',
      brandDescription: 'Modern skincare brand based on the principles of adaptive cosmetology.',
      contacts: 'Contacts',
      email: 'Email: info@linakauberg.com',
      phone: 'Phone: +33 1 23 45 67 89',
      information: 'Information',
      terms: 'Terms of Use',
      privacy: 'Privacy Policy',
      copyright: 'All rights reserved.'
    },
    // Image Results
    imageResults: {
      alt: 'Results of use',
      caption: 'Visible results after just one week of use'
    }
  },
  fr: {
    // Header
    header: {
      product: 'Produit',
      mixer: 'Essayez-le',
      about: 'À propos',
      faq: 'FAQ',
      cart: 'Panier'
    },
    // Hero
    hero: {
      badge: 'Collection Premium',
      title: 'Système Adaptatif',
      subtitle: 'Formule de soin personnalisée que vous créez vous-même. S\'adapte aux besoins de votre peau chaque jour.',
      price: '159 €',
      priceLabel: 'set complet',
      shipping: 'Livraison gratuite à partir de 50€',
      addToCart: 'Ajouter au panier',
      learnMore: 'En savoir plus',
      trustPoints: {
        hypoallergenic: 'Hypoallergénique',
        madeInKorea: 'Fabriqué en Corée',
        returnPolicy: 'Ingrédients minimaux'
      }
    },
    // Product Description
    productDescription: {
      text1: 'LK-cosmetics Adaptive System — un système de soin modulaire conçu pour une personnalisation quotidienne.',
      text2: 'Vous mélangez la base crème et les boosters actifs, créant une formule qui répond aux besoins de votre peau ici et maintenant.',
      text3: 'Le système convient à tous les types de peau et à une utilisation quotidienne.'
    },
    // Short Video
    shortVideo: {
      title: 'Système de Soin Adaptatif',
      description: 'Une courte vidéo sur le fonctionnement du système et comment créer une formule personnalisée.'
    },
    // Boosters
    boosters: {
      badge: 'Boosters Actifs',
      title: 'Boosters Actifs',
      description: 'Deux concentrés puissants pour personnaliser vos soins. Mélangez avec la Base Crème pour créer la formule parfaite.',
      hydraCollagen: {
        name: 'Hydra Collagen Booster',
        description: 'Hydratation concentrée avec complexe de collagène et acide hyaluronique pour une nutrition profonde de la peau.',
        benefits: {
          title: 'Avantages:',
          item1: 'Hydratation profonde',
          item2: 'Amélioration de l\'élasticité',
          item3: 'Restauration de la barrière cutanée'
        }
      },
      energyGlow: {
        name: 'Energy & Glow Booster',
        description: 'Activateur d\'éclat avec antioxydants et enzymes douces pour un teint frais et un éclat sain.',
        benefits: {
          title: 'Avantages:',
          item1: 'Éclat de la peau',
          item2: 'Uniformisation du teint',
          item3: 'Protection antioxydante'
        }
      }
    },
    // Cream Ingredients
    creamIngredients: {
      badge: 'Base Crème',
      title: 'Base Crème et Ingrédients',
      description: 'Base hypoallergénique avec ingrédients actifs qui renforcent l\'action des boosters.',
      creamBase: 'Base Crème',
      creamBaseLabel: 'Base de mélange',
      keyIngredients: 'Ingrédients Clés',
      visualPresentation: 'Présentation Visuelle des Ingrédients',
      ingredient1: {
        description: 'Hydratation profonde et rétention d\'humidité dans la peau'
      },
      ingredient2: {
        description: 'Restauration de la barrière protectrice de la peau'
      },
      ingredient3: {
        description: 'Stimulation de la production de collagène'
      },
      ingredient4: {
        description: 'Amélioration du teint et de la texture de la peau'
      },
      ingredient5: {
        description: 'Nutrition et adoucissement sans comédogénicité'
      }
    },
    // Cream Mixer
    creamMixer: {
      badge: 'Mélangeur Interactif',
      title: 'Combinez la Base Crème avec les Boosters',
      description: 'Sélectionnez jusqu\'à deux boosters pour voir comment ils agissent ensemble avec la base crème.',
      creamBase: 'Base Crème',
      creamBaseLabel: 'Base de mélange',
      clickToMix: 'Sélectionnez jusqu\'à deux boosters',
      startMix: 'Commencer le Mélange',
      mixed: 'Mélangé',
      resultTitle: 'Ce que fait cette combinaison :',
      reset: 'Essayer une autre combinaison',
      instruction: 'Sélectionnez un ou deux boosters, puis lancez le mélange.',
      combinations: {
        'hydra-collagen': 'Hydratation profonde et durable, amélioration de l\'élasticité. Idéal lorsque la peau est déshydratée ou tiraillée.',
        'energy-glow': 'Éclat visible et teint plus uniforme. Idéal lorsque la peau semble terne ou fatiguée.',
        'energy-glow+hydra-collagen': 'Hydratation intensive + éclat : améliore l\'élasticité, unifie le teint et donne un éclat frais et sain.'
      }
    },
    // Skin Advisor
    skinAdvisor: {
      badge: 'Check peau du jour',
      title: 'De quoi votre peau a‑t‑elle besoin aujourd\'hui ?',
      subtitle: 'Répondez à une question simple et nous vous suggérons combien de crème et combien de gouttes de chaque booster appliquer.',
      questionToday: 'Comment se sent la peau de votre visage aujourd\'hui ?',
      options: {
        dry_tight: 'Sèche, qui tiraille, manque de confort',
        dull_tired: 'Terne, fatiguée, teint irrégulier',
        oily_shiny: 'Grasse, brillance dans la zone T',
        normal_comfortable: 'Confortable, normale, pas de problème particulier',
        sensitive_irritated: 'Sensible, sujette aux rougeurs/irritations'
      },
      hint: 'Choisissez une ou plusieurs options qui correspondent à aujourd’hui — vous pouvez les changer chaque jour.',
      cta: 'Voir ma formule',
      resultTitle: 'Dosage recommandé pour aujourd’hui :',
      result: {
        base: 'Base Crème',
        hydra: 'Hydra Collagen Booster',
        energy: 'Energy & Glow Booster',
        baseAmount: 'Environ {{amount}} noisettes de Base Crème',
        drops: '{{count}} gouttes'
      },
      notes: {
        dry_tight: 'Quand la peau est sèche et tiraille, on augmente l’hydratation : plus de Base Crème et plus de Hydra Collagen, un minimum d’Energy & Glow.',
        dull_tired: 'Pour une peau terne et fatiguée, on mise sur l’éclat : plus d’Energy & Glow et une petite quantité de Hydra Collagen.',
        oily_shiny: 'Pour une peau grasse ou brillante, on utilise une quantité légère de Base Crème et davantage d’Energy & Glow pour un éclat maîtrisé.',
        normal_comfortable: 'Si la peau est confortable, on garde une formule équilibrée avec les deux boosters en proportions égales.',
        sensitive_irritated: 'Quand la peau est sensible ou irritée, on se concentre sur une hydratation douce avec Hydra Collagen et on minimise le booster éclat.'
      },
      disclaimer: 'Cette recommandation est indicative et ne remplace pas un avis dermatologique. Observez votre peau et ajustez le nombre de gouttes si nécessaire.'
    },
    // Trust Badges
    trustBadges: {
      title: 'Pourquoi Nous Faire Confiance',
      subtitle: 'Garanties Qualité et Sécurité',
      items: {
        hypoallergenic: {
          title: 'Hypoallergénique',
          description: 'Testé dermatologiquement'
        },
        natural: {
          title: 'Ingrédients Naturels',
          description: 'Composants synthétiques minimaux'
        },
        madeInKorea: {
          title: 'Fabriqué en Corée',
          description: 'Production de haute qualité'
        },
        science: {
          title: 'Scientifiquement Prouvé',
          description: 'Testé cliniquement'
        },
        eco: {
          title: 'Emballage Écologique',
          description: 'Matériaux recyclables'
        },
        guarantee: {
          title: 'Garantie Qualité',
          description: 'Formules minimalistes testées dermatologiquement'
        }
      }
    },
    // Benefits
    benefits: {
      title: 'Ce Que Fait le Produit',
      items: 'assure une hydratation profonde, augmente l\'élasticité et la fermeté de la peau, améliore le teint et donne de l\'éclat à la peau, aide à récupérer du stress et de la sécheresse, s\'adapte à l\'état de la peau chaque jour, minimum d\'ingrédients inutiles, développé et produit en Corée'
    },
    // Product Card
    productCard: {
      badge: 'Détails Produit',
      name: 'LK-cosmetics Adaptive System',
      price: '159 €',
      priceLabel: 'set complet',
      shipping: 'Livraison gratuite à partir de 50€',
      whatItIs: 'Qu\'est-ce que c\'est:',
      whatItIsText: 'Système de soin modulaire composé d\'une base crème et de deux boosters actifs.',
      whatItDoes: 'Ce que ça fait:',
      whatItDoesText: 'Permet de créer une formule individuelle pour les besoins quotidiens de la peau. Hydrate, restaure l\'élasticité, donne de l\'éclat.',
      includes: 'Inclut:',
      texture: 'Texture:',
      textureCream: 'Base Crème: texture crémeuse légère',
      textureBoosters: 'Boosters: concentrés liquides',
      textureMixed: 'Après mélange: émulsion crémeuse douce',
      suitableFor: 'Adapté pour:',
      suitableForText: 'Tous les types de peau, y compris sensible.',
      addToCart: 'Ajouter au panier',
      returnPolicy: 'Testé dermatologiquement',
      freeShipping: 'Livraison gratuite'
    },
    // Use Directions
    useDirections: {
      title: 'Comment Utiliser / Mode d\'Emploi',
      description: 'Processus simple pour créer une formule de soin personnalisée.',
      steps: {
        step1: {
          title: 'Base Crème',
          description: 'Appliquez une petite quantité de Base Crème sur votre paume ou dans un bol.'
        },
        step2: {
          title: 'Ajouter les Boosters',
          description: 'Ajoutez 2-3 gouttes d\'un ou deux boosters (Hydra Collagen et/ou Energy & Glow).'
        },
        step3: {
          title: 'Mélanger',
          description: 'Mélangez délicatement les ingrédients jusqu\'à obtenir une consistance uniforme.'
        },
        step4: {
          title: 'Appliquer',
          description: 'Appliquez le mélange prêt sur la peau du visage nettoyée avec des mouvements de massage légers.'
        }
      },
      frequency: {
        title: 'Fréquence d\'Utilisation',
        text: 'Utilisez le matin et/ou le soir, après le nettoyage de la peau.'
      },
      duration: {
        title: 'Durée d\'Utilisation',
        text: 'Le set dure 3-4 semaines avec une utilisation quotidienne.'
      }
    },
    // Guarantee
    guarantee: {
      badge: 'Garantie',
      title: 'Garantie Qualité',
      description: 'Nous sommes confiants dans la qualité de notre produit et mettons l’accent sur la sécurité et l’efficacité des formules.',
      items: {
        return: {
          title: 'Compatibilité Cutanée',
          text: 'Testé sur peau sensible sous contrôle dermatologique'
        },
        shipping: {
          title: 'Livraison Rapide',
          text: 'Livraison gratuite à partir de 50€'
        },
        safety: {
          title: 'Sécurité',
          text: 'Testé dermatologiquement, adapté à la peau sensible'
        }
      }
    },
    // Testimonials
    testimonials: {
      title: 'Témoignages',
      subtitle: 'Ce Que Disent Nos Clients',
      items: {
        item1: {
          text: 'Le système s’adapte vraiment à ma peau. Je vis à Berlin, ma peau réagit souvent aux changements de climat, mais avec ce système je peux ajuster la formule chaque jour selon l’état de ma peau.',
          author: 'Anna K.',
          location: 'Berlin, Allemagne'
        },
        item2: {
          text: 'Les résultats sont visibles dès la première semaine. Ma peau est plus hydratée, plus lumineuse, le teint est plus uniforme. J’aime l’approche très minimaliste et «européenne» — rien de superflu, seulement des formules efficaces.',
          author: 'Maria L.',
          location: 'Paris, France'
        },
        item3: {
          text: 'Approche minimaliste, efficacité maximale. J’utilise la base crème avec les boosters le soir, ma peau est devenue plus ferme et plus lisse. Les formules donnent la sensation d’un soin de pharmacie européenne.',
          author: 'Elena R.',
          location: 'Milan, Italie'
        },
        item4: {
          text: 'J’ai la peau sensible et un climat sec, je vis à Astana. Le système avec boosters permet d’augmenter l’hydratation les jours les plus secs sans surcharger la peau ni provoquer d’irritations.',
          author: 'Aliya T.',
          location: 'Astana, Kazakhstan'
        },
        item5: {
          text: 'Je travaille au bureau à Tallinn, ma peau se fatigue de l’air sec et des écrans. J’aime pouvoir changer les proportions des boosters et obtenir un teint plus frais et lumineux même en fin de journée.',
          author: 'Katrin O.',
          location: 'Tallinn, Estonie'
        },
      }
    },
    // FAQ
    faq: {
      title: 'FAQ',
      items: {
        item1: {
          question: 'Le système convient‑il aux peaux sensibles ?',
          answer: 'Oui. La Cream Base est formulée comme une base hypoallergénique avec un nombre minimal d’ingrédients. Le système est testé dermatologiquement et convient à tous les types de peau, y compris les peaux sensibles.'
        },
        item2: {
          question: 'Peut‑on utiliser deux boosters en même temps ?',
          answer: 'Oui. Hydra Collagen et Energy & Glow peuvent être mélangés à la Cream Base ensemble ou séparément. Nous recommandons de commencer par un seul booster pour observer la réaction de votre peau.'
        },
        item3: {
          question: 'En combien de temps voit‑on les premiers résultats ?',
          answer: 'Les premières améliorations sont généralement visibles après 7 à 10 jours d’utilisation régulière. Les effets plus marqués apparaissent après 2 à 3 semaines. Les résultats dépendent du type de peau et de la régularité d’utilisation.'
        },
        item4: {
          question: 'Peut‑on appliquer le booster directement sur la peau sans base ?',
          answer: 'Non. Les formules des boosters sont très concentrées et doivent être utilisées uniquement mélangées à la Cream Base. Cela assure une bonne répartition des actifs et limite les risques d’irritation.'
        },
        item5: {
          question: 'Le système convient‑il au soin du matin et du soir ?',
          answer: 'Oui. Vous pouvez utiliser le système matin et soir. Le matin, nous recommandons le booster Energy & Glow pour un teint frais et lumineux, le soir — Hydra Collagen pour la réparation.'
        },
        item6: {
          question: 'Y a‑t‑il une garantie de retour ?',
          answer: 'Oui. Nous offrons 30 jours pour retourner le produit s’il ne vous convient pas. Contactez notre service client pour organiser le retour.'
        },
        item7: {
          question: 'Où le produit est‑il fabriqué ?',
          answer: 'Le produit est développé et fabriqué en Corée du Sud, conformément à des normes de qualité strictes. Tous les ingrédients sont soumis à un contrôle qualité rigoureux.'
        },
      }
    },
    // About Brand
    aboutBrand: {
      badge: 'À Propos de la Marque',
      title: 'À Propos de la Marque LK-cosmetics',
      text1: 'LK-cosmetics est une marque de soin moderne basée sur les principes de la cosmétologie adaptative et une approche scientifique minimaliste.',
      text2: 'Nous créons des produits simples, efficaces et compréhensibles pour un usage quotidien, combinant les technologies coréennes avec les normes de qualité européennes.',
      text3: 'Chaque produit est développé en collaboration avec des dermatologues et subit des essais cliniques pour assurer une efficacité et une sécurité maximales.',
      values: {
        science: {
          title: 'Approche Scientifique',
          text: 'Chaque formule est basée sur des recherches cliniques et testée par des dermatologues.'
        },
        minimalism: {
          title: 'Minimalisme',
          text: 'Seulement les ingrédients nécessaires sans additifs inutiles. Simplicité et efficacité.'
        },
        transparency: {
          title: 'Transparence',
          text: 'Informations complètes sur la composition et l\'origine de chaque ingrédient.'
        }
      }
    },
    // Footer
    footer: {
      brand: 'LK-cosmetics',
      brandDescription: 'Marque de soin moderne basée sur les principes de la cosmétologie adaptative.',
      contacts: 'Contacts',
      email: 'Email: info@linakauberg.com',
      phone: 'Téléphone: +33 1 23 45 67 89',
      information: 'Information',
      terms: 'Conditions d\'utilisation',
      privacy: 'Politique de confidentialité',
      copyright: 'Tous droits réservés.'
    },
    // Cart Modal
    cart: {
      title: 'Panier',
      empty: 'Votre panier est vide',
      continueShopping: 'Continuer les achats',
      total: 'Total',
      checkout: 'Passer à la caisse',
      remove: 'Retirer',
      decrease: 'Diminuer la quantité',
      increase: 'Augmenter la quantité',
      close: 'Fermer'
    },
    // Checkout
    checkout: {
      title: 'Commande',
      emptyCart: 'Votre panier est vide',
      backToHome: 'Retour à l\'accueil',
      contactInfo: 'Informations de Contact',
      firstName: 'Prénom',
      lastName: 'Nom',
      email: 'Email',
      phone: 'Téléphone',
      deliveryAddress: 'Adresse de Livraison',
      country: 'Pays',
      city: 'Ville',
      postalCode: 'Code Postal',
      address: 'Adresse',
      deliveryMethod: 'Méthode de Livraison',
      selectDelivery: 'Sélectionnez la méthode de livraison',
      standardDelivery: 'Livraison Standard (5-7 jours)',
      expressDelivery: 'Livraison Express (2-3 jours)',
      pickup: 'Retrait en magasin',
      paymentMethod: 'Méthode de Paiement',
      selectPayment: 'Sélectionnez la méthode de paiement',
      card: 'Carte Bancaire',
      paypal: 'PayPal',
      bank: 'Virement Bancaire',
      agreeTerms: 'J\'accepte les',
      terms: 'conditions',
      and: 'et la',
      privacy: 'politique de confidentialité',
      submit: 'Confirmer la Commande',
      processing: 'Traitement...',
      yourOrder: 'Votre Commande',
      total: 'Total'
    },
    // Thank You
    thankYou: {
      title: 'Merci ! Votre Commande a été Reçue.',
      orderNumber: 'Numéro de Commande:',
      confirmation: 'Nous avons envoyé une confirmation de commande à votre email. Vous recevrez une notification sur le statut de la livraison.',
      backToHome: 'Retour à l\'accueil'
    },
    // Terms
    terms: {
      title: 'Conditions d\'Utilisation',
      intro1: 'Ces conditions d\'utilisation régissent l\'utilisation du site web LK-cosmetics et l\'achat de produits via notre boutique en ligne.',
      intro2: 'En utilisant notre site, vous acceptez ces conditions. Si vous n\'acceptez pas certaines conditions, veuillez ne pas utiliser notre site.',
      orders: 'Commandes et Paiement',
      ordersText: 'Toutes les commandes sont soumises à acceptation et confirmation. Nous nous réservons le droit de refuser d\'exécuter toute commande pour quelque raison que ce soit.',
      delivery: 'Livraison',
      deliveryText: 'Les délais de livraison sont approximatifs et peuvent varier selon votre localisation et la méthode de livraison choisie.',
      backToHome: '← Retour à l\'accueil'
    },
    // Privacy
    privacy: {
      title: 'Politique de Confidentialité',
      intro: 'LK-cosmetics respecte votre vie privée et s\'engage à protéger vos données personnelles.',
      collection: 'Collecte d\'Informations',
      collectionText: 'Nous collectons les informations que vous nous fournissez lors de la passation de commande, notamment le nom, l\'adresse email, l\'adresse de livraison et les informations de paiement.',
      usage: 'Utilisation des Informations',
      usageText: 'Nous utilisons les informations collectées pour traiter les commandes, communiquer avec vous concernant votre commande et améliorer nos services.',
      protection: 'Protection des Données',
      protectionText: 'Nous appliquons des mesures techniques et organisationnelles appropriées pour protéger vos données personnelles contre l\'accès non autorisé, la modification, la divulgation ou la destruction.',
      backToHome: '← Retour à l\'accueil'
    },
    // Common
    common: {
      scroll: 'Défiler'
    },
    // Image Results
    imageResults: {
      alt: 'Résultats d’utilisation',
      caption: 'Résultats visibles dès la première semaine d’utilisation'
    }
  },
  ru: {
    // Header
    header: {
      product: 'Продукт',
      mixer: 'Попробуйте',
      about: 'О бренде',
      faq: 'FAQ',
      cart: 'Корзина'
    },
    // Hero
    hero: {
      badge: 'Премиум Коллекция',
      title: 'Адаптивная Система',
      subtitle: 'Персонализированная формула ухода, которую вы создаёте сами. Адаптируется под потребности вашей кожи каждый день.',
      price: '159 €',
      priceLabel: 'полный набор',
      shipping: 'Бесплатная доставка при заказе от 50€',
      addToCart: 'Добавить в корзину',
      learnMore: 'Подробнее',
      trustPoints: {
        hypoallergenic: 'Гипоаллергенно',
        madeInKorea: 'Сделано в Корее',
        returnPolicy: 'Минимум лишних ингредиентов'
      }
    },
    // Product Description
    productDescription: {
      text1: 'LK-cosmetics Adaptive System — модульная система ухода, разработанная для ежедневной персонализации.',
      text2: 'Вы смешиваете крем-базу и активные бустеры, создавая формулу, которая отвечает потребностям вашей кожи здесь и сейчас.',
      text3: 'Система подходит для всех типов кожи и ежедневного применения.'
    },
    // Short Video
    shortVideo: {
      title: 'Адаптивная система ухода',
      description: 'Короткое видео о том, как работает система и как создать персонализированную формулу.'
    },
    // Boosters
    boosters: {
      badge: 'Активные Бустеры',
      title: 'Активные Бустеры',
      description: 'Два мощных концентрата для персонализации вашего ухода. Смешивайте с Cream Base для создания идеальной формулы.',
      hydraCollagen: {
        name: 'Hydra Collagen Booster',
        description: 'Концентрированное увлажнение с коллагеновым комплексом и гиалуроновой кислотой для глубокого питания кожи.',
        benefits: {
          title: 'Преимущества:',
          item1: 'Глубокое увлажнение',
          item2: 'Улучшение упругости',
          item3: 'Восстановление барьера кожи'
        }
      },
      energyGlow: {
        name: 'Energy & Glow Booster',
        description: 'Активатор сияния с антиоксидантами и мягкими ферментами для свежего тона и здорового блеска.',
        benefits: {
          title: 'Преимущества:',
          item1: 'Сияние кожи',
          item2: 'Выравнивание тона',
          item3: 'Антиоксидантная защита'
        }
      }
    },
    // Cream Ingredients
    creamIngredients: {
      badge: 'Крем-База',
      title: 'Крем-База и Состав',
      description: 'Гипоаллергенная основа с активными ингредиентами, усиливающая действие бустеров.',
      creamBase: 'Cream Base',
      creamBaseLabel: 'Основа для смешивания',
      keyIngredients: 'Ключевые Ингредиенты',
      visualPresentation: 'Визуальная Презентация Ингредиентов',
      ingredient1: {
        description: 'Глубокое увлажнение и удержание влаги в коже'
      },
      ingredient2: {
        description: 'Восстановление защитного барьера кожи'
      },
      ingredient3: {
        description: 'Стимуляция выработки коллагена'
      },
      ingredient4: {
        description: 'Улучшение тона и текстуры кожи'
      },
      ingredient5: {
        description: 'Питание и смягчение без комедогенности'
      }
    },
    // Cream Mixer
    creamMixer: {
      badge: 'Интерактивный Смеситель',
      title: 'Смешайте Крем-Базу с Бустерами',
      description: 'Выберите до двух бустеров, чтобы увидеть, как они работают вместе с крем-базой.',
      creamBase: 'Крем-База',
      creamBaseLabel: 'Основа для смешивания',
      clickToMix: 'Выберите до двух бустеров',
      startMix: 'Начать смешивание',
      mixed: 'Смешано',
      resultTitle: 'Что даёт это сочетание:',
      reset: 'Попробовать другое сочетание',
      instruction: 'Выберите один или два бустера, затем запустите смешивание.',
      combinations: {
        'hydra-collagen': 'Глубокое и длительное увлажнение, улучшение упругости кожи. Идеально, когда кожа ощущается сухой или стянутой.',
        'energy-glow': 'Заметное сияние и более ровный тон. Идеально, когда кожа выглядит тусклой или уставшей.',
        'energy-glow+hydra-collagen': 'Интенсивное увлажнение + сияние: улучшает упругость, выравнивает тон и придаёт свежий, здоровый вид.'
      }
    },
    // Skin Advisor
    skinAdvisor: {
      badge: 'Проверка кожи сегодня',
      title: 'Что нужно вашей коже сегодня?',
      subtitle: 'Ответьте на один простой вопрос, и мы подскажем, сколько крема и сколько капель каждого бустера нанести.',
      questionToday: 'Как сегодня ощущает себя кожа лица?',
      options: {
        dry_tight: 'Сухая, стянутая, есть дискомфорт',
        dull_tired: 'Тусклая, уставшая, неровный тон',
        oily_shiny: 'Жирная, блестит в Т‑зоне',
        normal_comfortable: 'Комфортная, нормальная, без особых проблем',
        sensitive_irritated: 'Чувствительная, склонна к покраснениям/раздражению'
      },
      hint: 'Выберите один или несколько вариантов, которые подходят именно сегодня — вы можете менять их каждый день.',
      cta: 'Посмотреть формулу',
      resultTitle: 'Рекомендованная дозировка на сегодня:',
      result: {
        base: 'Cream Base',
        hydra: 'Hydra Collagen Booster',
        energy: 'Energy & Glow Booster',
        baseAmount: 'Примерно {{amount}} горошины Cream Base',
        drops: '{{count}} капли'
      },
      notes: {
        dry_tight: 'Когда кожа сухая и стянутая, усиливаем увлажнение: больше Cream Base и больше Hydra Collagen, минимум Energy & Glow.',
        dull_tired: 'Для тусклой и уставшей кожи усиливаем сияние: больше Energy & Glow и небольшое количество Hydra Collagen.',
        oily_shiny: 'Для жирной или блестящей кожи используем лёгкое количество Cream Base и больше Energy & Glow для контролируемого сияния.',
        normal_comfortable: 'Если коже комфортно, поддерживаем сбалансированную формулу с двумя бустерами в равных пропорциях.',
        sensitive_irritated: 'Когда кожа чувствительная или раздражённая, делаем акцент на мягком увлажнении с Hydra Collagen и минимизируем бустер сияния.'
      },
      disclaimer: 'Рекомендация носит ориентировочный характер и не заменяет консультацию дерматолога. Наблюдайте за кожей и при необходимости корректируйте количество капель.'
    },
    // Trust Badges
    trustBadges: {
      title: 'Почему Нам Доверяют',
      subtitle: 'Гарантии Качества и Безопасности',
      items: {
        hypoallergenic: {
          title: 'Гипоаллергенно',
          description: 'Протестировано дерматологами'
        },
        natural: {
          title: 'Натуральные Ингредиенты',
          description: 'Минимум синтетических компонентов'
        },
        madeInKorea: {
          title: 'Сделано в Корее',
          description: 'Высокое качество производства'
        },
        science: {
          title: 'Научно Обосновано',
          description: 'Клинически протестировано'
        },
        eco: {
          title: 'Экологичная Упаковка',
          description: 'Перерабатываемые материалы'
        },
        guarantee: {
          title: 'Гарантия Качества',
          description: 'Минималистичные формулы, протестировано дерматологами'
        }
      }
    },
    // Benefits
    benefits: {
      title: 'Что Делает Продукт',
      items: 'обеспечивает глубокое увлажнение, повышает упругость и плотность кожи, улучшает тон и придаёт коже сияние, помогает восстановиться после стресса и сухости, адаптируется под состояние кожи каждый день, минимум лишних ингредиентов, разработано и произведено в Корее'
    },
    // Product Card
    productCard: {
      badge: 'Детали Продукта',
      name: 'LK-cosmetics Adaptive System',
      price: '159 €',
      priceLabel: 'полный набор',
      shipping: 'Бесплатная доставка при заказе от 50€',
      whatItIs: 'Что это:',
      whatItIsText: 'Модульная система ухода, состоящая из крем-базы и двух активных бустеров.',
      whatItDoes: 'Что делает:',
      whatItDoesText: 'Позволяет создавать индивидуальную формулу под ежедневные потребности кожи. Увлажняет, восстанавливает упругость, придаёт сияние.',
      includes: 'Включает:',
      texture: 'Текстура:',
      textureCream: 'Cream Base: лёгкая кремовая текстура',
      textureBoosters: 'Boosters: жидкие концентраты',
      textureMixed: 'После смешивания: мягкая кремовая эмульсия',
      suitableFor: 'Подходит для:',
      suitableForText: 'Все типы кожи, включая чувствительную.',
      addToCart: 'Добавить в корзину',
      returnPolicy: 'Протестировано дерматологами',
      freeShipping: 'Бесплатная доставка'
    },
    // Use Directions
    useDirections: {
      title: 'Как Использовать / Инструкция',
      description: 'Простой процесс создания персонализированной формулы ухода за кожей.',
      steps: {
        step1: {
          title: 'Cream Base',
          description: 'Нанесите небольшое количество Cream Base на ладонь или в миску.'
        },
        step2: {
          title: 'Добавьте Бустеры',
          description: 'Добавьте 2–3 капли одного или двух бустеров (Hydra Collagen и/или Energy & Glow).'
        },
        step3: {
          title: 'Смешайте',
          description: 'Аккуратно смешайте ингредиенты до получения однородной консистенции.'
        },
        step4: {
          title: 'Нанесите',
          description: 'Нанесите готовую смесь на очищенную кожу лица легкими массажными движениями.'
        }
      },
      frequency: {
        title: 'Частота Использования',
        text: 'Используйте утром и/или вечером, после очищения кожи.'
      },
      duration: {
        title: 'Длительность Использования',
        text: 'Набора хватает на 3–4 недели при ежедневном использовании.'
      }
    },
    // Guarantee
    guarantee: {
      badge: 'Гарантия',
      title: 'Гарантия Качества',
      description: 'Мы уверены в качестве нашего продукта и делаем акцент на безопасности и эффективности формул.',
      items: {
        return: {
          title: 'Совместимость с Кожей',
          text: 'Протестировано на чувствительной коже под дерматологическим контролем'
        },
        shipping: {
          title: 'Быстрая Доставка',
          text: 'Бесплатная доставка при заказе от 50€'
        },
        safety: {
          title: 'Безопасность',
          text: 'Протестировано дерматологами, подходит для чувствительной кожи'
        }
      }
    },
    // Testimonials
    testimonials: {
      title: 'Отзывы',
      subtitle: 'Что Говорят Наши Клиенты',
      items: {
        item1: {
          text: 'Система действительно адаптируется под мою кожу. Я живу в Берлине, кожа часто реагирует на смену климата, но с этой системой я могу каждый день подбирать формулу под текущее состояние кожи.',
          author: 'Анна К.',
          location: 'Берлин, Германия'
        },
        item2: {
          text: 'Результаты видны уже через неделю. Кожа стала более увлажнённой и сияющей, тон выровнялся. Очень минималистичный, «европейский» подход к уходу — без лишнего, только рабочие формулы.',
          author: 'Мария L.',
          location: 'Париж, Франция'
        },
        item3: {
          text: 'Минималистичный подход и максимальная эффективность. Использую базу крема с бустерами вечером, кожа стала более плотной и гладкой. Формулы ощущаются как уход из европейской аптеки.',
          author: 'Элена Р.',
          location: 'Милан, Италия'
        },
        item4: {
          text: 'У меня чувствительная кожа и сухой климат, живу в Астане. Система с бустерами позволяет усиливать увлажнение в самые сухие дни, при этом кожа не перегружена и не реагирует раздражением.',
          author: 'Алия Т.',
          location: 'Астана, Казахстан'
        },
        item5: {
          text: 'Работаю в офисе в Таллине, кожа устаёт от сухого воздуха и экрана. Мне нравится, что я могу менять пропорции бустеров и получать более «свежий» и сияющий вид даже в конце дня.',
          author: 'Катрин О.',
          location: 'Таллин, Эстония'
        }
      }
    },
    // FAQ
    faq: {
      title: 'FAQ',
      items: {
        item1: {
          question: 'Подходит ли система для чувствительной кожи?',
          answer: 'Да. Cream Base создана как гипоаллергенная основа с минимальным количеством компонентов. Система протестирована дерматологами и подходит для всех типов кожи, включая чувствительную.'
        },
        item2: {
          question: 'Можно ли использовать два бустера одновременно?',
          answer: 'Да. Hydra Collagen и Energy & Glow можно смешивать с Cream Base одновременно или по отдельности. Рекомендуем начать с одного бустера, чтобы увидеть, как ваша кожа реагирует.'
        },
        item3: {
          question: 'Как быстро будет заметен результат?',
          answer: 'Первые улучшения обычно видны через 7–10 дней регулярного использования. Более выраженный эффект — через 2–3 недели. Результаты зависят от типа кожи и регулярности применения.'
        },
        item4: {
          question: 'Можно ли наносить бустер напрямую на кожу без базы?',
          answer: 'Нет. Формулы бустеров высококонцентрированные и должны использоваться только в смеси с Cream Base. Это обеспечивает правильное распределение активных ингредиентов и предотвращает возможные раздражения.'
        },
        item5: {
          question: 'Подходит ли система для утреннего и вечернего ухода?',
          answer: 'Да. Систему можно использовать и утром, и вечером. Утром рекомендуется использовать Energy & Glow Booster для свежего сияния, вечером — Hydra Collagen Booster для восстановления.'
        },
        item6: {
          question: 'Содержит ли продукт отдушку?',
          answer: 'Формула создана с минималистичным подходом и не содержит тяжёлых парфюмерных композиций. Лёгкий косметический аромат быстро выветривается после нанесения.'
        },
        item7: {
          question: 'Где производится продукт?',
          answer: 'Продукт разработан и производится в Южной Корее с соблюдением строгих стандартов качества. Все ингредиенты проходят тщательный контроль качества.'
        }
      }
    },
    // About Brand
    aboutBrand: {
      badge: 'О Бренде',
      title: 'О Бренде LK-cosmetics',
      text1: 'LK-cosmetics — современный бренд ухода, основанный на принципах адаптивной косметологии и минималистичного научного подхода.',
      text2: 'Мы создаём простые, эффективные и понятные продукты для ежедневного использования, объединяя корейские технологии с европейскими стандартами качества.',
      text3: 'Каждый продукт разрабатывается в сотрудничестве с дерматологами и проходит клинические испытания для обеспечения максимальной эффективности и безопасности.',
      values: {
        science: {
          title: 'Научный Подход',
          text: 'Каждая формула основана на клинических исследованиях и проверена дерматологами.'
        },
        minimalism: {
          title: 'Минимализм',
          text: 'Только необходимые ингредиенты без лишних добавок. Простота и эффективность.'
        },
        transparency: {
          title: 'Прозрачность',
          text: 'Полная информация о составе и происхождении каждого ингредиента.'
        }
      }
    },
    // Footer
    footer: {
      brand: 'LK-cosmetics',
      brandDescription: 'Современный бренд ухода, основанный на принципах адаптивной косметологии.',
      contacts: 'Контакты',
      email: 'Email: info@linakauberg.com',
      phone: 'Телефон: +33 1 23 45 67 89',
      information: 'Информация',
      terms: 'Условия Использования',
      privacy: 'Политика Конфиденциальности',
      copyright: 'Все права защищены.'
    },
    // Cart Modal
    cart: {
      title: 'Корзина',
      empty: 'Ваша корзина пуста',
      continueShopping: 'Продолжить покупки',
      total: 'Итого',
      checkout: 'Перейти к оформлению',
      remove: 'Удалить',
      decrease: 'Уменьшить количество',
      increase: 'Увеличить количество',
      close: 'Закрыть'
    },
    // Checkout
    checkout: {
      title: 'Оформление заказа',
      emptyCart: 'Ваша корзина пуста',
      backToHome: 'Вернуться на главную',
      contactInfo: 'Контактная информация',
      firstName: 'Имя',
      lastName: 'Фамилия',
      email: 'Email',
      phone: 'Телефон',
      deliveryAddress: 'Адрес доставки',
      country: 'Страна',
      city: 'Город',
      postalCode: 'Индекс',
      address: 'Адрес',
      deliveryMethod: 'Способ доставки',
      selectDelivery: 'Выберите способ доставки',
      standardDelivery: 'Стандартная доставка (5-7 дней)',
      expressDelivery: 'Экспресс доставка (2-3 дня)',
      pickup: 'Самовывоз',
      paymentMethod: 'Способ оплаты',
      selectPayment: 'Выберите способ оплаты',
      card: 'Банковская карта',
      paypal: 'PayPal',
      bank: 'Банковский перевод',
      agreeTerms: 'Согласен с',
      terms: 'условиями',
      and: 'и',
      privacy: 'политикой конфиденциальности',
      submit: 'Подтвердить заказ',
      processing: 'Обработка...',
      yourOrder: 'Ваш заказ',
      total: 'Итого'
    },
    // Thank You
    thankYou: {
      title: 'Спасибо! Ваш заказ принят.',
      orderNumber: 'Номер заказа:',
      confirmation: 'Мы отправили подтверждение заказа на ваш email. Вы получите уведомление о статусе доставки.',
      backToHome: 'Вернуться на главную'
    },
    // Terms
    terms: {
      title: 'Условия использования',
      intro1: 'Настоящие условия использования регулируют использование веб-сайта LK-cosmetics и покупку продуктов через наш интернет-магазин.',
      intro2: 'Используя наш сайт, вы соглашаетесь с этими условиями. Если вы не согласны с какими-либо условиями, пожалуйста, не используйте наш сайт.',
      orders: 'Заказы и оплата',
      ordersText: 'Все заказы подлежат принятию и подтверждению. Мы оставляем за собой право отказать в выполнении любого заказа по любой причине.',
      delivery: 'Доставка',
      deliveryText: 'Сроки доставки указаны приблизительно и могут варьироваться в зависимости от вашего местоположения и выбранного способа доставки.',
      backToHome: '← Вернуться на главную'
    },
    // Privacy
    privacy: {
      title: 'Политика конфиденциальности',
      intro: 'LK-cosmetics уважает вашу конфиденциальность и обязуется защищать ваши личные данные.',
      collection: 'Сбор информации',
      collectionText: 'Мы собираем информацию, которую вы предоставляете нам при оформлении заказа, включая имя, адрес электронной почты, адрес доставки и платежную информацию.',
      usage: 'Использование информации',
      usageText: 'Мы используем собранную информацию для обработки заказов, связи с вами по поводу вашего заказа и улучшения наших услуг.',
      protection: 'Защита данных',
      protectionText: 'Мы применяем соответствующие технические и организационные меры для защиты ваших личных данных от несанкционированного доступа, изменения, раскрытия или уничтожения.',
      backToHome: '← Вернуться на главную'
    },
    // Common
    common: {
      scroll: 'Прокрутить'
    },
    // Image Results
    imageResults: {
      alt: 'Результаты использования',
      caption: 'Видимые результаты уже через неделю использования'
    }
  }
}

export function getTranslation(lang: Language, key: string): string {
  const keys = key.split('.')
  let value: any = translations[lang]
  
  for (const k of keys) {
    value = value?.[k]
    if (value === undefined) return key
  }
  
  return typeof value === 'string' ? value : key
}

