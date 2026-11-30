export interface ProductIndexDto {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
}

export interface ProductDto {
  id: number;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
}

export interface ProductForm {
  name: string;
  price: number;
  description: string;
  imageUrl: string;
}
