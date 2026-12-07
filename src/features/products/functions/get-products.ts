import { createServerFn } from "@tanstack/react-start";
import { filterProductSchema } from "../schemas/product.schema";
import { getProducts } from "../services/get-products-service";

export const getProductsFn = createServerFn({
	method: "GET",
})
	.validator(filterProductSchema)
	.handler(async ({ data }) => {
		return getProducts(data);
	});
