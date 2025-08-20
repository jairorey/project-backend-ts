import { Request, Response } from "express";
import products from "../../mock/products.mock.json";

export const getAllProducts = (req: Request, res: Response) => {
  res.json({
    msg: "getAllProducts",
    products,
  });
};
export const getProduct = (req: Request, res: Response) => {
  const { id } = req.params;
  const product = products.find((p) => p.id === id);
  if (!product) {
    return res.status(404).json({ msg: "Product not found" });
  }
  res.json({ msg: "getProductById", product });
};

export const createProduct = (req: Request, res: Response) => {
  const newProduct = req.body;
  products.push(newProduct);
  res.status(201).json({ msg: "createProduct", product: newProduct });
};

export const updateProduct = (req: Request, res: Response) => {
  const { id } = req.params;
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) {
    return res.status(404).json({ msg: "Product not found" });
  }
  products[index] = { ...products[index], ...req.body };
  res.json({ msg: "updateProduct", product: products[index] });
};

export const deleteProduct = (req: Request, res: Response) => {
  const { id } = req.params;
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) {
    return res.status(404).json({ msg: "Product not found" });
  }
  const deleted = products.splice(index, 1);
  res.json({ msg: "deleteProduct", product: deleted[0] });
};
