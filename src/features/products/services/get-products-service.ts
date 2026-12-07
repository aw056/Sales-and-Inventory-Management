import { productRepository } from "../repositories/product.repository";
import { filterProductSchema } from "../schemas/product.schema";

export async function getProducts(input: unknown) {
	const filters = filterProductSchema.parse(input);
	const businessId = "724ce2f2-3fe2-48d4-a5b4-acf38b7d588b";

	return productRepository.findAll({
		businessId,
		filters,
	});
}
