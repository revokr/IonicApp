export interface AdminLoginRequest {
    email: string;
    parola: string;
}

export const loginAdmin = async (data: AdminLoginRequest) => {
    const response = await fetch('http://localhost:5000/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });

    if (!response.ok) {
        throw new Error('Login failed. Check your credentials.');
    }

    return response.text(); // pentru început serverul trimite un mesaj simplu
};
