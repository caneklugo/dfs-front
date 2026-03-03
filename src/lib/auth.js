export function getToken() {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('token');
}

export function logout() {
    if (typeof window === 'undefined') return null;
    localStorage.removeItem('token');
}

export function clearToken() {
    if (typeof window === 'undefined') return null;
    localStorage.removeItem('token');
}


