/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ProductItem, WellnessPlan, Benefit, BlogArticle, FaqItem } from './types';

export const PHONE_NUMBER = "+923113813341";
export const WHATSAPP_LINK = `https://wa.me/923113813341?text=Hello%20Nutrition%20Bank,%20I'm%20interested%20in%20optimizing%20my%20health%20and%20learning%20more%20about%20your%20personalized%20plans.`;

export const PRODUCT_DRINKS: ProductItem[] = [
  {
    id: "ensure-formulas",
    name: "Ensure Premium Series",
    category: "Complete Nutrition",
    subCategory: "Meal Replacement & Strength Vigor",
    description: "Formulated for comprehensive daily health support, containing 28 essential vitamins and minerals alongside high-quality protein to support lean muscle development.",
    features: [
      "Original: Complete balanced daily nutrition formula",
      "High Protein: 16g protein with low sugar profiles",
      "Max Protein: 30g protein engineered for targeted muscle recovery"
    ],
    imageUrl: "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&q=80&w=800",
    accentColor: "#C8EB5F",
    scientificNotes: "Scientifically formulated with HMB to minimize organic muscle wear and shield cellular structure from progressive erosion."
  },
  {
    id: "boost-formulas",
    name: "Boost Vitality Solutions",
    category: "Complete Nutrition",
    subCategory: "Energy & Daily Stamina",
    description: "Designed for individuals looking to maintain energy reserves, packed with 26 key vitamins and minerals specifically optimized for quick cellular synthesis.",
    features: [
      "Standard Energy: Rich in Vitamin B-Complex for metabolical release",
      "Boost Plus: Calorically dense for advanced post-illness fortification",
      "High Protein: 20g whey-isolate mix for lean structure preservation"
    ],
    imageUrl: "https://i.postimg.cc/FKnczXC3/Gemini-Generated-Image-oeho63oeho63oeho.png",
    accentColor: "#D4AF37",
    scientificNotes: "Injected with natural, high-absorption magnesium compounds and direct mitochondrial energy catalysts."
  },
  {
    id: "glucerna-specialized",
    name: "Glucerna Blood Sugar Management",
    category: "Specialized Health Needs",
    subCategory: "Metabolic Control",
    description: "Specifically calibrated clinical beverage containing slow-release carbohydrates designed to help minimize blood sugar spikes and promote healthy insulin response.",
    features: [
      "Carbsteady® Technology: Scientifically validated low-glycemic system",
      "Heart-Healthy Lipids: Omega-3 fatty acids for cardiovascular screen",
      "Full Satiety: Rich fiber contents to support long-lasting appetite balance"
    ],
    imageUrl: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&q=80&w=800",
    accentColor: "#C8EB5F",
    scientificNotes: "Reduces postprandial glucose excursions by up to 43% when substituted for standard carbohydrates."
  },
  {
    id: "pediasure-specialized",
    name: "PediaSure Cellular Growth",
    category: "Specialized Health Needs",
    subCategory: "Pediatric Fortification",
    description: "Formulated with 37 essential growth nutrients to help children who lag in height, weight, or sensory growth catch up safely under science-backed supervision.",
    features: [
      "Triple Protein Complex: Multi-phase amino absorption patterns",
      "Symbiotic Action: Probiotics and prebiotics for intestinal health",
      "DHA & Lutein: Supports neurological and premium retinal development"
    ],
    imageUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=800",
    accentColor: "#D4AF37",
    scientificNotes: "Clinically proven to increase mass and heighten natural cellular immune markers in young developmental systems."
  },
  {
    id: "fresubin-specialized",
    name: "Fresubin Medical-Grade Shake",
    category: "Specialized Health Needs",
    subCategory: "Surgical Recovery",
    description: "Ultra-concentrated, premium liquid medical food engineered specifically for patients recovering from surgery, chronic illness, or progressive muscular degeneration.",
    features: [
      "2.0 kcal/ml Density: Premium high-caloric delivery in compact volume",
      "100% Free: Low lactose and gluten profiles to avoid secondary stress",
      "Broad Spectrum Micronutrients: Complete antioxidant reinforcement block"
    ],
    imageUrl: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=800",
    accentColor: "#C8EB5F",
    scientificNotes: "Dosed with surgical grade L-Glutamine and precise amino chains to stimulate rapid tissue healing."
  },
  {
    id: "premier-protein",
    name: "Premier Protein High Performance",
    category: "High Protein & Post-Workout",
    subCategory: "Elite Athletic Recover",
    description: "Our signature muscle repair elixir, offering a massive dose of high-purity protein with minimal sugar and fat to ensure rapid post-workout synthesis.",
    features: [
      "30g Clean Protein: Premium proprietary dairy-isolate blend",
      "1g Total Sugar: Exceptionally low glycemic load for shredded focus",
      "24 Vitamins & Minerals: Replenishes essential cellular salts instantly"
    ],
    imageUrl: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800",
    accentColor: "#D4AF37",
    scientificNotes: "Optimized with amino profile exceeding standard athletic thresholds, forcing instant cellular rebuild."
  },
  {
    id: "fairlife-filtered",
    name: "Fairlife Ultra-Filtered Elixir",
    category: "High Protein & Post-Workout",
    subCategory: "Pure Wellness Beverage",
    description: "Using patented cold-filtration, we separate milk into its five core components to deliver more calcium, higher protein, and zero lactose.",
    features: [
      "50% More Protein: Naturally concentrated via micro-filtration",
      "50% Less Sugar: Crafted by separating the heavy natural sugars",
      "100% Lactose-Free: Retaining rich, velvety, pure dairy creaminess"
    ],
    imageUrl: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=800",
    accentColor: "#C8EB5F",
    scientificNotes: "Preserves the delicate cellular integrity of bio-active calcium molecules for enhanced skeletal remodeling."
  }
];

export const WELLNESS_PLANS: WellnessPlan[] = [
  {
    id: "plan-deluxe",
    title: "Deluxe Nutrition Blueprint",
    subtitle: "Complete Metabolic Personalization",
    duration: "15-Day Elite Cycle",
    price: "$1,650",
    description: "An intensive metabolic reset. We analyze your bio-markers, lifestyle indicators, and physical benchmarks to draw a completely bespoke blueprint for your cellular optimization.",
    pillars: [
      "Deep Biochemical Analysis: Aligning food with metabolic rate",
      "Premium 24/7 Digital Concierge: Instant adjustments on demand",
      "Private Curated Guides: Bespoke grocery navigation blueprints"
    ],
    process: [
      "Phase 1: Baseline Assessment of cellular stress, rest quality, and diet",
      "Phase 2: Tactical Design of nutrient-dense meals and customized elixirs",
      "Phase 3: Real-Time Optimization through continuous biological iteration"
    ],
    imageUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "plan-budget",
    title: "Essential Scientific Starter",
    subtitle: "Structured Metabolic Integration",
    duration: "15-Day Standard Cycle",
    price: "$1,150",
    description: "Perfect for busy executives and high-performers seeking a professional entry into personalized wellness, providing powerful nutritional boundaries.",
    pillars: [
      "Macro-Nutrient Stabilization: Balancing fats, proteins, and complex carbs",
      "Steady Energy Release: Designed to neutralize mid-afternoon exhaustion",
      "80/20 Balance Architecture: Realistic flexibility with clear directions"
    ],
    process: [
      "Phase 1: Comprehensive physical habits and sleep quality evaluation",
      "Phase 2: Master plan setup with 20 delicious clean-protein recipes",
      "Phase 3: Periodic adjustments based on bi-weekly weight and performance"
    ],
    imageUrl: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800"
  }
];

export const CORE_BENEFITS: Benefit[] = [
  {
    id: "benefit-evidence",
    title: "Evidence-Based Planning",
    subtitle: "Nutritional Biochemistry",
    description: "No temporary fads, no starvation. Our guidance is rooted in advanced nutritional biochemistry. By balancing macronutrients—clean protein, healthy lipids, and low-glycemic complex carbohydrates—we construct a sustainable energetic environment.",
    iconName: "ShieldCheck"
  },
  {
    id: "benefit-metabolic",
    title: "Metabolic Health Integration",
    subtitle: "Lifestyle Chemistry",
    description: "Nutrition is only one side of the coin. We analyze how your professional stress, cortisol curves, circadian sleep quality, and daily step telemetry alter your macro requirements. We adapt our strategy to support your life.",
    iconName: "Cpu"
  },
  {
    id: "benefit-habits",
    title: "Long-Term Sustainable Habits",
    subtitle: "The 80/20 Luxury Rule",
    description: "We practice the 'slow and steady' methodology of lifestyle elevation. By training you on precise grocery decoding, upscale restaurant navigating, and high-society dining balance, we empower you with lifelong food independence.",
    iconName: "HeartPulse"
  }
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: "science-backed-wellness",
    title: "Nutrition Bank: Your Partner in Science-Backed Wellness",
    excerpt: "Achieving your health goals isn't about following the latest fad diet or cutting out entire food groups. It is about understanding your body's unique requirements...",
    date: "June 11, 2026",
    readTime: "6 Min Read",
    category: "Scientific Foundations",
    imageUrl: "https://i.postimg.cc/KjFNy0H9/Gemini-Generated-Image-oeho63oeho63oeho.png",
    content: [
      "Achieving your health goals isn't about following the latest fad diet or cutting out entire food groups. It is about understanding your body’s unique requirements and fueling it with the right nutrients at the right time. At Nutrition Bank, we bridge the gap between complex nutritional science and daily application, providing you with actionable strategies to transform your well-being.",
      "Many people struggle with their health journey because they rely on generic advice. A plan that works for a high-performance athlete is rarely suitable for someone managing a sedentary desk job or recovering from specific health challenges.",
      "True progress begins with personalization. When you align your intake with your metabolic rate, lifestyle, and specific health markers, you stop guessing and start seeing results. Whether you are looking to manage weight, increase energy levels, or simply understand how different foods impact your daily performance, the foundational step is a data-driven approach to what you consume.",
      "The Pillars of Our Approach:",
      "1. Evidence-Based Dietary Planning: We don't believe in temporary fixes. Our guidance is rooted in nutritional biochemistry. By focusing on macronutrient balance—protein, healthy fats, and complex carbohydrates—we help you create a sustainable eating environment that keeps your blood sugar stable and your energy consistent throughout the day.",
      "2. Metabolic Health & Lifestyle Integration: Nutrition is only one side of the coin. We analyze how your lifestyle, stress levels, and sleep quality influence your nutritional needs. Our team helps you adapt your habits, ensuring that your diet supports your life, not the other way around.",
      "3. Long-Term Sustainable Habits: We prioritize the 'slow and steady' method. By teaching you how to make informed decisions at the grocery store, in restaurants, and during family gatherings, we empower you to maintain your health for the long term without feeling restricted.",
      "Ready to Optimize Your Health? Your body is the most sophisticated machine you will ever own. It deserves the best fuel and a strategy built specifically for its needs. Connect with our concierge to explore how we can help you build your custom nutrition blueprint. At Nutrition Bank, we are committed to turning your health goals into your daily reality."
    ]
  }
];

export const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question: "How do I know if a personalized nutrition plan is right for me?",
    answer: "If you have felt frustrated by generic dieting or find it difficult to maintain energy levels throughout the day, a personalized approach is the missing link. It removes the guesswork by focusing on your body's unique chemistry and daily hormonal triggers."
  },
  {
    id: "faq-2",
    question: "Can I still eat the foods I enjoy?",
    answer: "Absolutely. We believe that a sustainable diet must align with luxury and enjoyment. Our focus is on the 80/20 rule: fueling your body with highly dense, science-vetted nutrients 80% of the time, while allowing for custom flexibility 20% of the time."
  },
  {
    id: "faq-3",
    question: "Is nutritional consulting necessary for weight management?",
    answer: "While it is technically possible to lose weight through raw caloric restriction, nutritional consulting ensures you shed the right kind of cellular mass (adipose tissue/fat) while fully preserving clean muscle structure and protective bone density."
  },
  {
    id: "faq-4",
    question: "How soon will I see results?",
    answer: "While biological chemistry differs per individual, most of our clients report significant positive spikes in cellular energy, enhanced focus, improved sleep quality, and lighter digestive states within the first two weeks."
  },
  {
    id: "faq-5",
    question: "Can this help with specific health conditions?",
    answer: "Yes. We specialize in offering custom nutritional elixirs and macro planning that complements expert medical advice for diabetes, cardiovascular stress, gastro-intestinal sensitivity, and chronic post-recovery metabolic declines."
  }
];
