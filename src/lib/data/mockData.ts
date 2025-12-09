import type {
	Store,
	Transaction,
	Payment,
	Withdrawal,
	User,
	TransactionChartData,
	PeriodType
} from '$lib/types';

export const mockStores: Store[] = [
	{
		id: 'store-1',
		name: 'Sample Central',
		owner: 'John Doe',
		status: 'active',
		joinedDate: '2024-01-15',
		address: '123 Main Street, Jakarta',
		phone: '+62 812-3456-7890'
	},
	{
		id: 'store-2',
		name: 'Sample North',
		owner: 'Jane Smith',
		status: 'active',
		joinedDate: '2024-02-20',
		address: '456 North Avenue, Bandung',
		phone: '+62 812-3456-7891'
	},
	{
		id: 'store-3',
		name: 'Sample South',
		owner: 'Bob Johnson',
		status: 'active',
		joinedDate: '2024-03-10',
		address: '789 South Road, Surabaya',
		phone: '+62 812-3456-7892'
	},
	{
		id: 'store-4',
		name: 'Sample East',
		owner: 'Alice Williams',
		status: 'inactive',
		joinedDate: '2024-04-05',
		address: '321 East Boulevard, Yogyakarta',
		phone: '+62 812-3456-7893'
	}
];

export const mockUsers: User[] = [
	{
		id: 'user-1',
		name: 'Admin User',
		email: 'admin@juskode.com',
		role: 'admin',
		status: 'active',
		lastLogin: '2024-12-09T10:30:00Z',
		createdAt: '2024-01-01'
	},
	{
		id: 'user-2',
		name: 'Manager One',
		email: 'manager1@juskode.com',
		role: 'manager',
		status: 'active',
		lastLogin: '2024-12-09T09:15:00Z',
		createdAt: '2024-01-15'
	},
	{
		id: 'user-3',
		name: 'Viewer User',
		email: 'viewer@juskode.com',
		role: 'viewer',
		status: 'active',
		lastLogin: '2024-12-08T14:20:00Z',
		createdAt: '2024-02-01'
	},
	{
		id: 'user-4',
		name: 'Manager Two',
		email: 'manager2@juskode.com',
		role: 'manager',
		status: 'inactive',
		lastLogin: '2024-12-01T08:00:00Z',
		createdAt: '2024-03-01'
	}
];

const generateTransactions = (): Transaction[] => {
	const transactions: Transaction[] = [];
	const statuses: Transaction['status'][] = ['paid', 'pending', 'failed'];
	const paymentMethods: Transaction['paymentMethod'][] = ['cash', 'card', 'e-wallet', 'bank_transfer'];
	const products = ['Orange Juice', 'Apple Juice', 'Mango Juice', 'Mixed Fruit', 'Strawberry Juice'];

	for (let i = 1; i <= 200; i++) {
		const store = mockStores[Math.floor(Math.random() * mockStores.length)];
		const daysAgo = Math.floor(Math.random() * 365);
		const date = new Date();
		date.setDate(date.getDate() - daysAgo);
		date.setHours(Math.floor(Math.random() * 24), Math.floor(Math.random() * 60));

		const productCount = Math.floor(Math.random() * 3) + 1;
		const transactionProducts = [];
		let total = 0;

		for (let j = 0; j < productCount; j++) {
			const quantity = Math.floor(Math.random() * 5) + 1;
			const price = Math.floor(Math.random() * 50000) + 10000;
			transactionProducts.push({
				name: products[Math.floor(Math.random() * products.length)],
				quantity,
				price
			});
			total += quantity * price;
		}

		if (isNaN(total) || total <= 0) {
			total = Math.floor(Math.random() * 200000) + 50000;
		}

		transactions.push({
			id: `trans-${i}`,
			storeId: store.id,
			storeName: store.name,
			userId: `user-${Math.floor(Math.random() * 50) + 1}`,
			userName: `Customer ${Math.floor(Math.random() * 50) + 1}`,
			products: transactionProducts,
			totalAmount: total,
			paymentMethod: paymentMethods[Math.floor(Math.random() * paymentMethods.length)],
			status: statuses[Math.floor(Math.random() * statuses.length)],
			createdAt: date.toISOString()
		});
	}

	return transactions.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
};

export const mockTransactions: Transaction[] = generateTransactions();

let paidTransactions = mockTransactions.filter((t) => t.status === 'paid');
if (paidTransactions.length < 30) {
	const needed = 30 - paidTransactions.length;
	const otherTransactions = mockTransactions.filter((t) => t.status !== 'paid');
	for (let i = 0; i < needed && i < otherTransactions.length; i++) {
		paidTransactions.push({
			...otherTransactions[i],
			status: 'paid' as const
		});
	}
}

export const mockPayments: Payment[] = paidTransactions.map((t, index) => {
	const amount = Number(t.totalAmount) || Math.floor(Math.random() * 500000) + 100000;
	const validAmount = isNaN(amount) || amount <= 0 ? Math.floor(Math.random() * 500000) + 100000 : amount;
	return {
		id: `payment-${index + 1}`,
		storeId: t.storeId,
		storeName: t.storeName,
		amount: validAmount,
		paymentMethod: t.paymentMethod,
		transactionId: t.id,
		date: t.createdAt || new Date().toISOString(),
		status: 'completed' as const
	};
});

export const mockWithdrawals: Withdrawal[] = [
	{
		id: 'withdrawal-1',
		storeId: 'store-1',
		storeName: 'Sample Central',
		amount: 5000000,
		requestDate: '2024-12-05T10:00:00Z',
		processedDate: '2024-12-06T14:30:00Z',
		status: 'completed',
		bankDetails: {
			bankName: 'Bank BCA',
			accountNumber: '1234567890',
			accountName: 'John Doe'
		}
	},
	{
		id: 'withdrawal-2',
		storeId: 'store-2',
		storeName: 'Sample North',
		amount: 3500000,
		requestDate: '2024-12-07T09:00:00Z',
		status: 'pending',
		bankDetails: {
			bankName: 'Bank Mandiri',
			accountNumber: '0987654321',
			accountName: 'Jane Smith'
		}
	},
	{
		id: 'withdrawal-3',
		storeId: 'store-1',
		storeName: 'Sample Central',
		amount: 7500000,
		requestDate: '2024-12-01T11:00:00Z',
		processedDate: '2024-12-02T15:00:00Z',
		status: 'completed',
		bankDetails: {
			bankName: 'Bank BCA',
			accountNumber: '1234567890',
			accountName: 'John Doe'
		}
	},
	{
		id: 'withdrawal-4',
		storeId: 'store-3',
		storeName: 'Sample South',
		amount: 2000000,
		requestDate: '2024-12-08T08:00:00Z',
		status: 'approved',
		bankDetails: {
			bankName: 'Bank BRI',
			accountNumber: '1122334455',
			accountName: 'Bob Johnson'
		}
	},
	{
		id: 'withdrawal-5',
		storeId: 'store-2',
		storeName: 'Sample North',
		amount: 4200000,
		requestDate: '2024-12-03T10:00:00Z',
		processedDate: '2024-12-04T11:00:00Z',
		status: 'completed',
		bankDetails: {
			bankName: 'Bank Mandiri',
			accountNumber: '0987654321',
			accountName: 'Jane Smith'
		}
	},
	{
		id: 'withdrawal-6',
		storeId: 'store-1',
		storeName: 'Sample Central',
		amount: 3000000,
		requestDate: '2024-12-09T14:00:00Z',
		status: 'pending',
		bankDetails: {
			bankName: 'Bank BCA',
			accountNumber: '1234567890',
			accountName: 'John Doe'
		}
	},
	{
		id: 'withdrawal-7',
		storeId: 'store-3',
		storeName: 'Sample South',
		amount: 1800000,
		requestDate: '2024-12-02T09:00:00Z',
		processedDate: '2024-12-03T10:00:00Z',
		status: 'completed',
		bankDetails: {
			bankName: 'Bank BRI',
			accountNumber: '1122334455',
			accountName: 'Bob Johnson'
		}
	},
	{
		id: 'withdrawal-8',
		storeId: 'store-2',
		storeName: 'Sample North',
		amount: 2500000,
		requestDate: '2024-12-06T08:00:00Z',
		status: 'approved',
		bankDetails: {
			bankName: 'Bank Mandiri',
			accountNumber: '0987654321',
			accountName: 'Jane Smith'
		}
	}
];

const generateChartData = (period: PeriodType, storeIds?: string[]): TransactionChartData[] => {
	const data: TransactionChartData[] = [];
	const now = new Date();
	let count = 0;

	const filteredTransactions = storeIds
		? mockTransactions.filter((t) => storeIds.includes(t.storeId))
		: mockTransactions;

	switch (period) {
		case 'day':
			count = 24;
			for (let i = 0; i < count; i++) {
				const date = new Date(now);
				date.setHours(date.getHours() - (count - i - 1));
				date.setMinutes(0);
				date.setSeconds(0);
				date.setMilliseconds(0);
				
				const nextHour = new Date(date);
				nextHour.setHours(nextHour.getHours() + 1);
				
				const hourTransactions = filteredTransactions.filter((t) => {
					const tDate = new Date(t.createdAt);
					return tDate >= date && tDate < nextHour;
				});
				
				data.push({
					date: date.toISOString(),
					transactions: hourTransactions.length,
					amount: hourTransactions.reduce((sum, t) => sum + (t.status === 'paid' ? t.totalAmount : 0), 0)
				});
			}
			break;
		case 'week':
			count = 7;
			for (let i = 0; i < count; i++) {
				const date = new Date(now);
				date.setDate(date.getDate() - (count - i - 1));
				date.setHours(0, 0, 0, 0);
				
				const nextDay = new Date(date);
				nextDay.setDate(nextDay.getDate() + 1);
				
				const dayTransactions = filteredTransactions.filter((t) => {
					const tDate = new Date(t.createdAt);
					return tDate >= date && tDate < nextDay;
				});
				
				data.push({
					date: date.toISOString(),
					transactions: dayTransactions.length,
					amount: dayTransactions.reduce((sum, t) => sum + (t.status === 'paid' ? t.totalAmount : 0), 0)
				});
			}
			break;
		case 'month':
			count = 30;
			for (let i = 0; i < count; i++) {
				const date = new Date(now);
				date.setDate(date.getDate() - (count - i - 1));
				date.setHours(0, 0, 0, 0);
				
				const nextDay = new Date(date);
				nextDay.setDate(nextDay.getDate() + 1);
				
				const dayTransactions = filteredTransactions.filter((t) => {
					const tDate = new Date(t.createdAt);
					return tDate >= date && tDate < nextDay;
				});
				
				data.push({
					date: date.toISOString(),
					transactions: dayTransactions.length,
					amount: dayTransactions.reduce((sum, t) => sum + (t.status === 'paid' ? t.totalAmount : 0), 0)
				});
			}
			break;
		case 'year':
			count = 12;
			for (let i = 0; i < count; i++) {
				const date = new Date(now);
				date.setMonth(date.getMonth() - (count - i - 1));
				date.setDate(1);
				date.setHours(0, 0, 0, 0);
				
				const monthStart = new Date(date.getFullYear(), date.getMonth(), 1);
				const monthEnd = new Date(date.getFullYear(), date.getMonth() + 1, 0, 23, 59, 59, 999);
				
				const monthTransactions = filteredTransactions.filter((t) => {
					const tDate = new Date(t.createdAt);
					return tDate >= monthStart && tDate <= monthEnd;
				});
				
				data.push({
					date: date.toISOString(),
					transactions: monthTransactions.length,
					amount: monthTransactions.reduce((sum, t) => sum + (t.status === 'paid' ? t.totalAmount : 0), 0)
				});
			}
			break;
	}

	const hasData = data.length > 0 && data.some((d) => d.transactions > 0 || d.amount > 0);
	
	if (!hasData && data.length > 0) {
		const baseTransactions = period === 'day' ? 8 : period === 'week' ? 15 : period === 'month' ? 25 : 50;
		const baseAmount = period === 'day' ? 2000000 : period === 'week' ? 5000000 : period === 'month' ? 8000000 : 20000000;
		
		return data.map((d, i) => {
			const variation = Math.sin((i / Math.max(data.length, 1)) * Math.PI * 2) * 0.3 + 1;
			return {
				...d,
				transactions: Math.max(1, Math.floor(baseTransactions * variation)),
				amount: Math.max(100000, Math.floor(baseAmount * variation))
			};
		});
	}

	if (data.length === 0) {
		const now = new Date();
		const sampleData: TransactionChartData[] = [];
		const count = period === 'day' ? 24 : period === 'week' ? 7 : period === 'month' ? 30 : 12;
		const baseTransactions = period === 'day' ? 8 : period === 'week' ? 15 : period === 'month' ? 25 : 50;
		const baseAmount = period === 'day' ? 2000000 : period === 'week' ? 5000000 : period === 'month' ? 8000000 : 20000000;
		
		for (let i = 0; i < count; i++) {
			let date = new Date(now);
			if (period === 'day') {
				date.setHours(date.getHours() - (count - i - 1));
			} else if (period === 'week' || period === 'month') {
				date.setDate(date.getDate() - (count - i - 1));
			} else {
				date.setMonth(date.getMonth() - (count - i - 1));
			}
			
			const variation = Math.sin((i / count) * Math.PI * 2) * 0.3 + 1;
			sampleData.push({
				date: date.toISOString(),
				transactions: Math.max(1, Math.floor(baseTransactions * variation)),
				amount: Math.max(100000, Math.floor(baseAmount * variation))
			});
		}
		return sampleData;
	}

	return data;
};

export const getChartData = (period: PeriodType, storeIds?: string[]): TransactionChartData[] => {
	return generateChartData(period, storeIds);
};

