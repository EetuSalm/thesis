import { writable } from 'svelte/store';
import type { Product } from './api/api';

export const cart = writable<Product[]>([]);
