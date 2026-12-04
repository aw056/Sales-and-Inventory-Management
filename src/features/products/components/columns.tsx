import { createColumnHelper } from "@tanstack/react-table";
import type { DataTableFeatures } from "#/components/ui/data-table-features";
import type { Product } from "../types/product.types";

const columnHelper = createColumnHelper<DataTableFeatures, Product>();

export const columns = columnHelper.columns([
	columnHelper.accessor("name", {
		header: "Product Name",
	}),
	columnHelper.accessor("sku", {
		header: "SKU",
	}),
	columnHelper.accessor("selling_price", {
		header: "Selling Price",
	}),
	columnHelper.accessor("is_active", {
		header: "Status",
	}),
]);
