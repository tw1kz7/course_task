import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import Header from '../components/Header';
import { AuthContext } from '../context/AuthContext';
import { FiGithub, FiExternalLink, FiArrowLeft, FiPlus } from 'react-icons/fi';

const ProfilePage = () => {
    const { id } = useParams();
    const { user, token } = useContext(AuthContext);
    const [developer, setDeveloper] = useState(null);
    const [loading, setLoading] = useState(true);
    const [statusMessage, setStatusMessage] = useState('');
    const [reviews, setReviews] = useState([]);
    const [newReview, setNewReview] = useState('');
    const [showProjectForm, setShowProjectForm] = useState(false);
    const [newProject, setNewProject] = useState({ title: '', description: '', repoUrl: '', liveUrl: '', isPrivate: false });

    const fetchProfileAndReviews = async () => {
        try {
            const resProfile = await axios.get(`http://localhost:5001/api/developers/${id}`);
            setDeveloper(resProfile.data);
            if (resProfile.data?.projectId) {
                const resReviews = await axios.get(`http://localhost:5001/api/reviews/project/${resProfile.data.projectId}`);
                setReviews(resReviews.data);
            }
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    useEffect(() => { fetchProfileAndReviews(); }, [id]);

    const handleStatusChange = async (e) => {
        const newStatus = e.target.value;
        try {
            await axios.patch('http://localhost:5001/api/profiles/status', { status: newStatus }, { headers: { Authorization: `Bearer ${token}` } });
            setDeveloper(prev => ({ ...prev, status: newStatus }));
            setStatusMessage('Статус оновлено!');
            setTimeout(() => setStatusMessage(''), 3000);
        } catch (err) { console.error(err); }
    };

    const handleAddProject = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5001/api/projects', newProject, { headers: { Authorization: `Bearer ${token}` } });
            setShowProjectForm(false);
            setNewProject({ title: '', description: '', repoUrl: '', liveUrl: '', isPrivate: false });
            fetchProfileAndReviews();
        } catch (err) { console.error(err); }
    };

    const handleAddReview = async (e) => {
        e.preventDefault();
        if (!newReview.trim()) return;
        try {
            await axios.post('http://localhost:5001/api/reviews', { projectId: developer.projectId, commentText: newReview }, { headers: { Authorization: `Bearer ${token}` } });
            setNewReview('');
            const res = await axios.get(`http://localhost:5001/api/reviews/project/${developer.projectId}`);
            setReviews(res.data);
        } catch (err) { console.error(err); }
    };

    const isOwner = user && user.profile_id === parseInt(id);

    return (
        <>
            <Header />
            <main style={{ maxWidth: '800px', margin: '40px auto', padding: '0 20px' }}>
                <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-primary)', marginBottom: '24px', fontWeight: '500', textDecoration: 'none' }}>
                    <FiArrowLeft /> Повернутися до списку
                </Link>
                {loading ? <p>Завантаження профілю...</p> : !developer ? <h2>Розробника не знайдено</h2> : (
                    <div style={{ backgroundColor: 'var(--color-surface)', padding: '32px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
                        <div style={{ display: 'flex', gap: '24px', marginBottom: '32px', alignItems: 'flex-start' }}>
                            <img src={developer.avatarUrl || 'https://via.placeholder.com/150'} alt={developer.name} style={{ width: '150px', height: '150px', borderRadius: '50%', objectFit: 'cover' }} />
                            <div style={{ flex: 1 }}>
                                <h1 style={{ fontSize: '28px', marginBottom: '12px' }}>{developer.name}</h1>
                                {isOwner ? (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <select value={developer.status || 'В активному пошуку'} onChange={handleStatusChange} style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--color-primary)', color: 'var(--color-primary-hover)', backgroundColor: 'var(--color-primary-light)', fontWeight: '600', cursor: 'pointer' }}>
                                            <option value="В активному пошуку">В активному пошуку</option>
                                            <option value="Розглядаю пропозиції">Розглядаю пропозиції</option>
                                            <option value="Пошук роботи неактуальний">Пошук роботи неактуальний</option>
                                        </select>
                                        {statusMessage && <span style={{ color: 'var(--color-primary)', fontSize: '14px' }}>{statusMessage}</span>}
                                    </div>
                                ) : (
                                    <span style={{ backgroundColor: 'var(--color-primary-light)', color: 'var(--color-primary-hover)', padding: '6px 12px', borderRadius: 'var(--radius-full)', fontSize: '14px', fontWeight: '600' }}>{developer.status || 'В активному пошуку'}</span>
                                )}
                            </div>
                        </div>

                        <div style={{ marginBottom: '32px' }}>
                            <h3 style={{ fontSize: '20px', marginBottom: '12px' }}>Про мене</h3>
                            <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.6' }}>{developer.description}</p>
                        </div>

                        {developer.projectTitle && (
                            <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '32px', marginBottom: '32px' }}>
                                <h3 style={{ fontSize: '20px', marginBottom: '16px' }}>Головний проєкт: {developer.projectTitle}</h3>
                                <p style={{ color: 'var(--color-text-muted)', marginBottom: '20px' }}>{developer.projectDescription}</p>
                                <div style={{ display: 'flex', gap: '16px' }}>
                                    {developer.repoUrl && <a href={developer.repoUrl} target="_blank" rel="noreferrer" className="btn btn-outline"><FiGithub style={{ marginRight: '8px' }} /> Код</a>}
                                    {developer.liveUrl && <a href={developer.liveUrl} target="_blank" rel="noreferrer" className="btn btn-primary"><FiExternalLink style={{ marginRight: '8px' }} /> Live Demo</a>}
                                </div>
                            </div>
                        )}

                        {developer.projectId && (
                            <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '32px', marginBottom: '32px' }}>
                                <h3 style={{ fontSize: '20px', marginBottom: '16px' }}>Відгуки до проєкту</h3>
                                {user && (
                                    <form onSubmit={handleAddReview} style={{ marginBottom: '24px', display: 'flex', gap: '10px' }}>
                                        <input type="text" placeholder="Напишіть свій відгук..." value={newReview} onChange={(e) => setNewReview(e.target.value)} style={{ flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid var(--color-border)' }} />
                                        <button type="submit" className="btn btn-primary">Надіслати</button>
                                    </form>
                                )}
                                {reviews.length > 0 ? (
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                        {reviews.map(r => (
                                            <div key={r.id} style={{ backgroundColor: 'var(--color-bg-main)', padding: '16px', borderRadius: '8px' }}>
                                                <div style={{ fontWeight: '600', marginBottom: '4px' }}>{r.author_name}</div>
                                                <div style={{ color: 'var(--color-text-muted)', fontSize: '14px' }}>{r.comment_text}</div>
                                            </div>
                                        ))}
                                    </div>
                                ) : <p style={{ color: 'var(--color-text-muted)' }}>Ще немає відгуків.</p>}
                            </div>
                        )}

                        {isOwner && (
                            <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '32px' }}>
                                <button onClick={() => setShowProjectForm(!showProjectForm)} className="btn btn-outline" style={{ width: '100%', display: 'flex', justifyContent: 'center', gap: '8px' }}><FiPlus /> {showProjectForm ? 'Скасувати' : 'Додати новий проєкт'}</button>
                                {showProjectForm && (
                                    <form onSubmit={handleAddProject} style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                        <input type="text" placeholder="Назва проєкту" required value={newProject.title} onChange={e => setNewProject({...newProject, title: e.target.value})} style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--color-border)' }} />
                                        <textarea placeholder="Опис проєкту" required value={newProject.description} onChange={e => setNewProject({...newProject, description: e.target.value})} style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--color-border)', minHeight: '100px' }} />
                                        <input type="url" placeholder="GitHub" value={newProject.repoUrl} onChange={e => setNewProject({...newProject, repoUrl: e.target.value})} style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--color-border)' }} />
                                        <input type="url" placeholder="Live Demo" value={newProject.liveUrl} onChange={e => setNewProject({...newProject, liveUrl: e.target.value})} style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--color-border)' }} />
                                        <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                                            <input type="checkbox" checked={newProject.isPrivate} onChange={e => setNewProject({...newProject, isPrivate: e.target.checked})} /> Приватний проєкт
                                        </label>
                                        <button type="submit" className="btn btn-primary">Зберегти проєкт</button>
                                    </form>
                                )}
                            </div>
                        )}
                    </div>
                )}
            </main>
        </>
    );
};

export default ProfilePage;