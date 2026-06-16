import { BASE_URL } from './authApi';
import type { Customer, Bankaccount } from '../object/dashboard';

async function authFetch(url: string): Promise<Response> {
    const token = sessionStorage.getItem('accessToken');

    let response = await fetch(url, {
        headers: {
            'Content-Type': 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        credentials: 'include', // sends the HttpOnly refresh cookie
    });

    // Access token expired — try to refresh
    if (response.status === 401) {
        const refreshed = await tryRefresh();
        if (refreshed) {
            const newToken = sessionStorage.getItem('accessToken');
            response = await fetch(url, {
                headers: {
                    'Content-Type': 'application/json',
                    ...(newToken ? { Authorization: `Bearer ${newToken}` } : {}),
                },
                credentials: 'include',
            });
        } else {
            // Refresh failed — send back to login
            sessionStorage.removeItem('accessToken');
            window.location.href = '/';
            throw new Error('Session expired.');
        }
    }

    return response;
}

async function tryRefresh(): Promise<boolean> {
    try {
        const res = await fetch(`${BASE_URL}/refresh`, {
            method: 'POST',
            credentials: 'include',
        });

        if (!res.ok) return false;

        const data = await res.json();
        if (data.accessToken) {
            sessionStorage.setItem('accessToken', data.accessToken);
            return true;
        }
        return false;
    } catch {
        return false;
    }
}

export async function getAllCustomers(): Promise<Customer[]> {
    const res = await authFetch(`${BASE_URL}/customer/GetAllCustomers`);
    if (!res.ok) throw { status: res.status };
    return res.json();
}

export async function getAllBankaccountsByCustomerId(customerId: number): Promise<Bankaccount[]> {
    const res = await authFetch(`${BASE_URL}/customer/GetAllBankaccountsByCustomerId?customerId=${customerId}`);
    if (!res.ok) throw { status: res.status };
    return res.json();
}

export async function getBankaccountById(bankaccountId: number): Promise<Bankaccount> {
    const res = await authFetch(`${BASE_URL}/bankaccount/GetBankaccountById?bankaccountId=${bankaccountId}`);
    if (!res.ok) throw { status: res.status };
    return res.json();
}