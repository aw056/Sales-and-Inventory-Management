import { useQuery } from "@tanstack/react-query";
import { getProductsFn } from "../functions/get-products";
import type { fitlerProduct } from "../types/product.types";
import { productKeys } from "./query.key";

export function useProducts(filters: fitlerProduct) {
	return useQuery({
		queryKey: productKeys.list(filters),
		queryFn: () => getProductsFn({ data: filters }),
	});
}
