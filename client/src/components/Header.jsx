import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiCode } from 'react-icons/fi';
import { AuthContext } from '../context/AuthContext';
import './Header.css';

const Header = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    return (
        <header className="main-header">
            <div className="header-container">
                <Link to="/" className="logo-section" style={{ textDecoration: 'none' }}>
                    <FiCode className="logo-icon" />
                    <span className="logo-text">Prepired</span>
                </Link>
                <div className="nav-actions">
                    {user ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <span style={{ color: 'var(--color-text-muted)', fontWeight: '500' }}>
                Привіт, {user.email.split('@')[0]}!
              </span>
                            {user.profile_id && (
                                <Link to={`/profile/${user.profile_id}`} className="btn btn-outline">Мій профіль</Link>
                            )}
                            <button onClick={() => { logout(); navigate('/'); }} className="btn btn-primary">Вийти</button>
                        </div>
                    ) : (
                        <>
                            <Link to="/login" className="btn btn-outline">Увійти</Link>
                            <Link to="/register" className="btn btn-primary">Зареєструватися</Link>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;