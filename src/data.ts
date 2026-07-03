/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { StatItem, FacilityItem, MembershipPlan, GalleryItem } from './types';

// @ts-expect-error - image asset import for Vite bundler
import heroGymBg from './assets/images/hero_gym_bg_1783071866610.jpg';
// @ts-expect-error - image asset import for Vite bundler
import strengthZone from './assets/images/strength_zone_1783071880618.jpg';
// @ts-expect-error - image asset import for Vite bundler
import cardioZone from './assets/images/cardio_zone_1783071892119.jpg';
// @ts-expect-error - image asset import for Vite bundler
import coolingVentilation from './assets/images/cooling_ventilation_1783071902059.jpg';
// @ts-expect-error - image asset import for Vite bundler
import gymGallery1 from './assets/images/gym_gallery_1_1783071919088.jpg';
// @ts-expect-error - image asset import for Vite bundler
import gymGallery2 from './assets/images/gym_gallery_2_1783071931674.jpg';

export const STATS_DATA: StatItem[] = [
  {
    id: 'stat-1',
    value: '35+',
    label: 'Machines',
    description: 'High-end imported heavy machines'
  },
  {
    id: 'stat-2',
    value: '3000',
    label: 'Sq. Feet',
    description: 'Expansive, premium structured layout'
  },
  {
    id: 'stat-3',
    value: 'Premium',
    label: 'Cooling',
    description: 'Full-ducted HVAC air management'
  },
  {
    id: 'stat-4',
    value: 'Unisex',
    label: 'Gym',
    description: 'Safe, professional environment for all'
  }
];

export const FACILITIES_DATA: FacilityItem[] = [
  {
    id: 'fac-1',
    title: 'Modern Equipment',
    description: 'State-of-the-art selectorized, plate-loaded, and cable machines for elite-tier body conditioning.',
    iconName: 'Dumbbell',
    image: gymGallery2
  },
  {
    id: 'fac-2',
    title: 'Duct Cooling',
    description: 'Heavy industrial centralized duct cooling system ensuring optimized cool workout temperatures.',
    iconName: 'Wind',
    image: coolingVentilation
  },
  {
    id: 'fac-3',
    title: 'Exhaust Ventilation',
    description: 'Continuous heavy-duty fresh air induction and dynamic exhaust systems for zero stuffiness.',
    iconName: 'Airplay',
    image: coolingVentilation
  },
  {
    id: 'fac-4',
    title: 'Fans & Airflow',
    description: 'Strategic high-volume low-speed (HVLS) overhead fans for constant comforting skin-level breeze.',
    iconName: 'Zap',
    image: heroGymBg
  },
  {
    id: 'fac-5',
    title: 'Strength Training',
    description: 'Olympic platforms, professional power racks, heavy barbells, and dumbells up to 50kg.',
    iconName: 'Flame',
    image: strengthZone
  },
  {
    id: 'fac-6',
    title: 'Cardio Zone',
    description: 'Interactive high-tech commercial treadmills, premium cross trainers, and spin-bikes.',
    iconName: 'HeartPulse',
    image: cardioZone
  }
];

export const PLANS_DATA: MembershipPlan[] = [
  {
    id: 'plan-basic',
    title: 'Basic Membership',
    tagline: 'Access to premium equipment and state-of-the-art facilities.',
    features: [
      'Full Access to Gym Floor (All 35+ Machines)',
      'Cardio Zone & High-Tech Treadmills',
      'Advanced Duct Cooling & High Airflow',
      'Locker Room & Shower Access',
      'Dynamic Exhaust Ventilation System',
      'General Trainer Support'
    ],
    accentColor: 'orange'
  },
  {
    id: 'plan-premium',
    title: 'Premium Membership',
    tagline: 'The ultimate fitness tier with custom workouts and extended perks.',
    features: [
      'All Basic Membership Perks',
      'Customized Workout Plan Creation',
      'Dedicated Nutrition & Diet Counseling',
      'Priority Access to Premium Platforms',
      'Locker Reservation & Towel Service',
      'Bi-weekly Body Composition Analysis',
      '1 Guest Pass Per Month'
    ],
    isPopular: true,
    accentColor: 'red'
  },
  {
    id: 'plan-pt',
    title: 'Personal Training',
    tagline: 'One-on-one professional mentorship with certified elite coaches.',
    features: [
      'All Premium Membership Perks',
      '1-on-1 Certified Personal Coach',
      'Daily Progress Tracking & Adjustments',
      'Elite Form Correction & Injury Prevention',
      'Personalized Recovery & Mobility Routines',
      'Strength, Conditioning & Hypertrophy Focus',
      '24/7 Digital Messaging with your Coach'
    ],
    accentColor: 'orange'
  }
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: 'gal-1',
    imageUrl: heroGymBg,
    title: 'Main Gym Floor Layout',
    category: 'Interior'
  },
  {
    id: 'gal-2',
    imageUrl: strengthZone,
    title: 'Strength Lifting Platforms',
    category: 'Strength'
  },
  {
    id: 'gal-3',
    imageUrl: cardioZone,
    title: 'Commercial Cardio Station',
    category: 'Cardio'
  },
  {
    id: 'gal-4',
    imageUrl: coolingVentilation,
    title: 'Heavy Duct Air Cooling',
    category: 'Facilities'
  },
  {
    id: 'gal-5',
    imageUrl: gymGallery1,
    title: 'High-Performance Lifting Area',
    category: 'Strength'
  },
  {
    id: 'gal-6',
    imageUrl: gymGallery2,
    title: 'Deluxe Heavy Dumbbell Rack',
    category: 'Equipment'
  }
];
