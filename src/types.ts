/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface StatItem {
  id: string;
  value: string;
  label: string;
  description: string;
}

export interface FacilityItem {
  id: string;
  title: string;
  description: string;
  iconName: string; // Used to look up Lucide icons dynamically
  image?: string;   // Image associated with the facility
}

export interface MembershipPlan {
  id: string;
  title: string;
  tagline: string;
  features: string[];
  isPopular?: boolean;
  accentColor: 'orange' | 'red';
}

export interface GalleryItem {
  id: string;
  imageUrl: string;
  title: string;
  category: string;
}

export interface InquiryFormData {
  name: string;
  phone: string;
  fitnessGoal: string;
  membershipInterest: string;
  message?: string;
}
