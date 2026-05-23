import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import Header from '../components/Header';

const RegisterPage = () => {
    const [formData, setFormData] = useState({
        firstName: '', lastName: '', email: '', password: '', role: 'developer'
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5001/api/auth/register', formData);
            navigate('/login');
        } catch (err) {
            setError(err.response?.data?.message || 'Помилка реєстрації');
        }
    };

    return (
        <>
            <Header />
            <div style={{ maxWidth: '400px', margin: '40px auto', padding: '30px', backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)', border: '1px solid var(--color-border)' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Реєстрація</h2>

                {error && <div style={{ color: 'red', marginBottom: '15px', textAlign: 'center' }}>{error}</div>}

                <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <div style={{ flex: 1 }}>
                            <label style={{ display: 'block', marginBottom: '5px' }}>Ім'я</label>
                            <input type="text" name="firstName" onChange={handleChange} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--color-border)' }} />
                        </div>
                        <div style={{ flex: 1 }}>
                            <label style={{ display: 'block', marginBottom: '5px' }}>Прізвище</label>
                            <input type="text" name="lastName" onChange={handleChange} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--color-border)' }} />
                        </div>
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '5px' }}>Роль</label>
                        <select name="role" onChange={handleChange} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--color-border)' }}>
                            <option value="developer">Розробник</option>
                            <option value="employer">Роботодавець</option>
                        </select>
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '5px' }}>Email</label>
                        <input type="email" name="email" onChange={handleChange} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--color-border)' }} />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '5px' }}>Пароль</label>
                        <input type="password" name="password" onChange={handleChange} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--color-border)' }} />
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ marginTop: '10px' }}>Зареєструватися</button>
                </form>
                <p style={{ textAlign: 'center', marginTop: '20px' }}>
                    Вже маєте акаунт? <Link to="/login" style={{ color: 'var(--color-primary)' }}>Увійти</Link>
                </p>
            </div>
        </>
    );
};

export default RegisterPage;