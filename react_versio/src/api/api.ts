export interface Product {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  description: string; 
}

export const getProducts = async (): Promise<Product[]> => {
  const response = await fetch('https://dummyjson.com/products');
  const data = await response.json();
  return data.products;
};


export const getProductById = async (id: string): Promise<Product> => {
  const response = await fetch(`https://dummyjson.com/products/${id}`);
  const data = await response.json();
  return data;
};