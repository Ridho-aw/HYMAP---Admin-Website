import React, { useState } from 'react';
import './styles/Login.css';
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await fetch('http://localhost:3000/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.message || 'Login gagal');
      }

      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Tidak dapat terhubung ke server');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="halo container-fluid">
      <div className="row min-vh-100">

        <div className="kiri col-md-5 text-white d-flex flex-column justify-content-center p-5">
          <h1 className="h1-kiri fs-1 fw-bold">HYMAP</h1>
          <p className="p-kiri fst-italic">Hydro Management Application</p>
        </div>

        <div className="kanan col-md-7 bg-white text-dark d-flex flex-column justify-content-center align-items-center">
          <h3 className="mb-4">Silakan Login terlebih dahulu</h3>

          <form className="w-100" style={{ maxWidth: '400px' }} onSubmit={handleLogin}>
            <div className="mb-3">
              <div className='mb-3'>
                <input
                  type="text"
                  className="form-control rounded-pill"
                  id="username"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <input
                  type="password"
                  className="form-control rounded-pill"
                  id="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className="text-center m-2">
                <button
                  type="button"
                  className="btn btn-link text-decoration-none"
                  onClick={() => setShowForgotModal(true)}
                >
                  Lupa Username/Password?
                </button>
              </div>

              <div>
                {error && <p className="text-center text-danger" role="alert">{error}</p>}

                <button type="submit" className="w-100 btn-custom" disabled={loading}>
                  {loading ? 'Memeriksa...' : 'Login'}
                </button>
              </div>
            </div>
          </form>
        </div>

      </div>

      {showForgotModal && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)', zIndex: 1050 }}
          onClick={() => setShowForgotModal(false)}
        >
          <div
            className="bg-white rounded-4 p-4 shadow"
            style={{ maxWidth: '380px', width: '90%' }}
            onClick={(e) => e.stopPropagation()}
          >
            <h5 className="fw-bold mb-2">Lupa Username atau Password?</h5>
            <p className="text-muted small mb-4">
              Untuk reset akun HYMAP, silakan hubungi admin HYDRO.
            </p>
            <div className="d-flex justify-content-end">
              <button
                type="button"
                className="btn-custom"
                onClick={() => setShowForgotModal(false)}
              >
                Mengerti
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Login;