
// Added import to resolve the missing 'React' namespace error for React.ReactNode
import React from 'react';

export interface Testimonial {
  id: number;
  name: string;
  age: number;
  content: string;
  rating: number;
  image: string;
}

export interface Benefit {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface FaqItem {
  question: string;
  answer: string;
}