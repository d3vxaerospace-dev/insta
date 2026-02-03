
import { Neighborhood } from './types';

export const BHUBANESWAR_NEIGHBORHOODS: Neighborhood[] = [
  {
    id: 'patia',
    name: 'Patia',
    coordinates: { lat: 20.3588, lng: 85.8333 },
    tags: ['KIIT', 'Infocity', 'Patia Square', 'Magneto', 'DLF Cyber City']
  },
  {
    id: 'saheed-nagar',
    name: 'Saheed Nagar',
    coordinates: { lat: 20.2894, lng: 85.8440 },
    tags: ['Bhawani Mall', 'RD Women\'s University', 'Pantaloons', 'Vani Vihar']
  },
  {
    id: 'nayapalli',
    name: 'Nayapalli',
    coordinates: { lat: 20.2961, lng: 85.8189 },
    tags: ['IRC Village', 'Indradhanu Market', 'ISKON Temple', 'Crown Hotel']
  },
  {
    id: 'jayadev-vihar',
    name: 'Jayadev Vihar',
    coordinates: { lat: 20.3015, lng: 85.8273 },
    tags: ['Pal Heights', 'XIMB', 'Fortune Tower', 'Mayfair']
  },
  {
    id: 'khandagiri',
    name: 'Khandagiri',
    coordinates: { lat: 20.2625, lng: 85.7836 },
    tags: ['Caves', 'ITER College', 'SUM Hospital', 'Amity']
  }
];

export const SCAN_MESSAGES = [
  "Bypassing high-level filters for deep neighborhood crawl...",
  "Cross-referencing {locality} tags with student directories...",
  "Scanning localized geotag clusters for regular user activity...",
  "Extracting handles from public mentions in neighborhood forums...",
  "Analyzing local business 'Followed By' chains for residents...",
  "Aggregating personal profiles from localized event check-ins...",
  "Parsing micro-locality mentions in Bhubaneswar social circles...",
  "Finalizing comprehensive handle list for {locality} residents..."
];
