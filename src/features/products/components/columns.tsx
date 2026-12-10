import { createColumnHelper } from "@tanstack/react-table";
import { Circle, MoreHorizontal, PenBoxIcon, Trash, X } from "lucide-react";
import { Badge } from "#/components/ui/badge";
import { Button } from "#/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "#/components/ui/dropdown-menu";
import type { DataTableFeatures } from "#/lib/data-table-features";
import { formatRupiah } from "#/lib/format-rupiah";
import type { Product } from "../types/product.types";

const columnHelper = createColumnHelper<DataTableFeatures, Product>();

export const columns = columnHelper.columns([
	columnHelper.accessor("sku", {
		header: "Code",
	}),
	columnHelper.accessor("name", {
		header: "Name",
	}),
	columnHelper.accessor("selling_price", {
		header: "Selling Price",
		cell: ({ row }) => {
			const amount = Number(row.getValue("selling_price"));
			const formatted = formatRupiah(amount);
			return <p>{formatted}</p>;
		},
	}),
	columnHelper.accessor("is_active", {
		header: () => <p className="text-center">Status</p>,
		cell: ({ row }) => {
			const status = row.getValue("is_active") ? "Active" : "Not active";
			const icon = row.getValue("is_active") ? (
				<Circle fill="green" data-icon="inline-start" strokeWidth={0} />
			) : (
				<Circle fill="red" data-icon="inline-start" strokeWidth={0} />
			);
			return (
				<div className="text-center">
					<Badge variant="secondary">
						{icon}
						{status}
					</Badge>
				</div>
			);
		},
	}),
	columnHelper.display({
		id: "actions",
		cell: ({ row }) => {
			const product = row.original;
			return (
				<div className="text-end">
					<DropdownMenu>
						<DropdownMenuTrigger
							render={<Button variant="ghost" size="icon" />}
						>
							<MoreHorizontal />
						</DropdownMenuTrigger>
						<DropdownMenuContent>
							<DropdownMenuGroup>
								<DropdownMenuLabel>More</DropdownMenuLabel>
								<DropdownMenuItem>
									<PenBoxIcon />
									Edit
								</DropdownMenuItem>
								<DropdownMenuItem>
									<X />
									Non active
								</DropdownMenuItem>
								<DropdownMenuSeparator />
								<DropdownMenuItem variant="destructive">
									<Trash />
									Delete
								</DropdownMenuItem>
							</DropdownMenuGroup>
						</DropdownMenuContent>
					</DropdownMenu>
				</div>
			);
		},
	}),
]);
