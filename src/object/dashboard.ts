export interface Customer {
    id: number;
    firstName: string;
    lastName: string;
}

export interface Bankaccount {
    id: number;
    type: string;
    balance?: number;
}