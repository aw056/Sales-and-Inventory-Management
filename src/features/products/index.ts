// components
export { default as ProductTable } from "./components/product-table";

// Hooks
export { useProducts } from "./hooks/use-products";

// Schemas
export {
	createProductSchema,
	deleteProductSchema,
	filterProductSchema,
	updateProductSchema,
} from "./schemas/product.schema";

// Types
export type {
	CreateProductInput,
	filterProductInput,
	fitlerProduct,
	Product,
	UpdateProductInput,
} from "./types/product.types";
