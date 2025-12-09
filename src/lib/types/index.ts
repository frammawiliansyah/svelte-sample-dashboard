export type PeriodType = 'year' | 'month' | 'week' | 'day';

export interface Store {
	id: string;
	name: string;
	owner: string;
	status: 'active' | 'inactive';
	joinedDate: string;
	address?: string;
	phone?: string;
}

export interface Transaction {
	id: string;
	storeId: string;
	storeName: string;
	userId: string;
	userName: string;
	products: {
		name: string;
		quantity: number;
		price: number;
	}[];
	totalAmount: number;
	paymentMethod: 'cash' | 'card' | 'e-wallet' | 'bank_transfer';
	status: 'paid' | 'pending' | 'failed';
	createdAt: string;
}

export interface Payment {
	id: string;
	storeId: string;
	storeName: string;
	amount: number;
	paymentMethod: 'cash' | 'card' | 'e-wallet' | 'bank_transfer';
	transactionId: string;
	date: string;
	status: 'completed' | 'pending' | 'failed';
}

export interface Withdrawal {
	id: string;
	storeId: string;
	storeName: string;
	amount: number;
	requestDate: string;
	processedDate?: string;
	status: 'pending' | 'approved' | 'rejected' | 'completed';
	bankDetails: {
		bankName: string;
		accountNumber: string;
		accountName: string;
	};
}

export interface User {
	id: string;
	name: string;
	email: string;
	role: 'admin' | 'manager' | 'viewer';
	status: 'active' | 'inactive';
	lastLogin?: string;
	createdAt: string;
	password?: string; // Only for form handling, not in display
}

export interface Role {
	id: string;
	name: 'admin' | 'manager' | 'viewer';
	permissions: string[];
}

export interface ChartData {
	period: PeriodType;
	labels: string[];
	values: number[];
	storeIds?: string[];
}

export interface TransactionChartData {
	date: string;
	transactions: number;
	amount: number;
}

