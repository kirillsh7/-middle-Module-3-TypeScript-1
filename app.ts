
interface Product {
	price: number;
	discount: number;
	isInstallment: boolean;
	months: number;
}

const totalPrice = (product: Product): number => {

	let total = product.price - (product.price * product.discount) / 100;

	if (product.isInstallment) {
		total = total / product.months;
	}

	return total;
};

const price = totalPrice({ price: 100000, discount: 25, isInstallment: true, months: 12 });

console.log(price); // 6250