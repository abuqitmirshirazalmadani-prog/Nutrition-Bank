/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  subCategory?: string;
  description: string;
  features: string[];
  price?: string;
  imageUrl: string;
  accentColor: string; // e.g. '#C8EB5F' (Lime) or '#D4AF37' (Gold)
  scientificNotes?: string;
}

export interface WellnessPlan {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  price?: string;
  description: string;
  pillars: string[];
  process: string[];
  imageUrl: string;
}

export interface Benefit {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  readTime: string;
  date: string;
  category: string;
  imageUrl: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
