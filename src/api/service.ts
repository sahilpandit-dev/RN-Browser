import axios from 'axios';
import { Product } from '../types';

const apiClient = axios.create({
  baseURL: 'https://fakestoreapi.com',
  timeout: 10_000,
  headers: { 'Content-Type': 'application/json' },
});

export const fetchProducts = async (): Promise<Product[]> => {
  const { data } = await apiClient.get<Product[]>('/products');
  return data;
};

export const fetchCategories = async (): Promise<string[]> => {
  const { data } = await apiClient.get<string[]>('/products/categories');
  return data;
};
