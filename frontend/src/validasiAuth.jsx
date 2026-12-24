import { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ValidasiAuth = () => {
    const [status, setStatus] = useState('checking');

    useEffect(() => {
        fetch('http://localhost:3000/auth/me', {
            credentials: 'include',
        })
            .then((response) => {
                setStatus(response.ok ? 'authenticated' : 'unauthenticated');
            })
            .catch(() => {
                setStatus('unauthenticated');
            });
    }, []);

    if (status === 'checking') return <p>Memeriksa sesi...</p>;
    if (status === 'unauthenticated') return <Navigate to="/" replace />;

    return <Outlet />;
};

export default ValidasiAuth;