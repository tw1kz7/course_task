import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Header from '../components/Header';
import DeveloperCard from '../components/DeveloperCard';

function HomePage() {
    const [developers, setDevelopers] = useState([]);
    const [loading, setLoading] = useState(true);

    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        axios.get('http://localhost:5001/api/developers')
            .then(response => {
                setDevelopers(response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error('Помилка при завантаженні даних:', error);
                setLoading(false);
            });
    }, []);

    // Логіка фільтрації
    const filteredDevelopers = developers.filter(dev => {
        const query = searchQuery.toLowerCase();
        const matchName = dev.name.toLowerCase().includes(query);
        const matchSkills = dev.skills.some(skill => skill.toLowerCase().includes(query));

        return matchName || matchSkills;
    });

    return (
        <>
            <Header />

            <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '40px 20px' }}>
                <div style={{ marginBottom: '30px' }}>
                    <h1 style={{ fontSize: '32px', color: 'var(--color-text-main)', marginBottom: '8px' }}>
                        Знайдіть ідеального розробника
                    </h1>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '16px' }}>
                        Переглядайте портфоліо та навички кандидатів у стилі Preply
                    </p>
                </div>

                {/* --- ПОЧАТОК: Панель пошуку --- */}
                <div style={{ marginBottom: '30px' }}>
                    <input
                        type="text"
                        placeholder="Пошук за навичками (напр., React) або іменем..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        style={{
                            width: '100%',
                            padding: '16px 20px',
                            fontSize: '16px',
                            borderRadius: 'var(--radius-lg)',
                            border: '1px solid var(--color-border)',
                            outline: 'none',
                            boxShadow: 'var(--shadow-sm)',
                            transition: 'border-color 0.2s',
                        }}
                        onFocus={(e) => e.target.style.borderColor = 'var(--color-primary)'}
                        onBlur={(e) => e.target.style.borderColor = 'var(--color-border)'}
                    />
                </div>

                {loading ? (
                    <p>Завантаження розробників...</p>
                ) : (
                    <div className="developers-list">
                        {filteredDevelopers.length > 0 ? (
                            filteredDevelopers.map(dev => (
                                <DeveloperCard key={dev.profile_id} developer={dev} />
                            ))
                        ) : (
                            <div style={{ textAlign: 'center', padding: '40px', color: 'var(--color-text-muted)' }}>
                                <h3>Нікого не знайдено 😔</h3>
                                <p>Спробуйте змінити критерії пошуку</p>
                            </div>
                        )}
                    </div>
                )}
            </main>
        </>
    );
}

export default HomePage;