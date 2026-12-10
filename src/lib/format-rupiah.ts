export function formatRupiah(value: number) {
	const amount = Number(value);
	const formatted = new Intl.NumberFormat("id-ID", {
		style: "currency",
		currency: "IDR",
	}).format(amount);

	return formatted;
}
