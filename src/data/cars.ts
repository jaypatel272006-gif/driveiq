import { Vehicle } from '../types/car';
import { VEHICLES_DATA } from './vehicles';

export const CARS_DATA: Vehicle[] = VEHICLES_DATA;

export const BRANDS = ['All', ...Array.from(new Set(VEHICLES_DATA.map(v => v.brand)))];
export const BODY_TYPES = ['All', ...Array.from(new Set(VEHICLES_DATA.map(v => v.bodyType)))];
export const FUEL_TYPES = ['All', 'Petrol', 'Diesel', 'CNG', 'Hybrid', 'Electric'];
export const TRANSMISSION_TYPES = ['All', 'Manual', 'AMT', 'CVT', 'DCT', 'Torque Converter', 'iMT', 'Single Speed'];