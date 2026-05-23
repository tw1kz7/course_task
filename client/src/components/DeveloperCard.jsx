import React from 'react';
import './DeveloperCard.css';
import { FiGithub, FiExternalLink, FiStar } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const DeveloperCard = ({ developer }) => {
    return (
        <div className="dev-card">
            <div className="dev-card-left">
                <div className="dev-avatar">
                    <img src={developer.avatarUrl} alt={developer.name} />
                </div>
                <div className="dev-info">
                    <div className="dev-header">
                        <h2>{developer.name}</h2>
                        <span className="dev-status">В активному пошуку</span>
                    </div>
                    <p className="dev-title">{developer.projectTitle}</p>
                    <p className="dev-bio">{developer.description}</p>

                    <div className="dev-skills">
                        {developer.skills.map((skill, index) => (
                            <span key={index} className="skill-tag">{skill}</span>
                        ))}
                    </div>
                </div>
            </div>

            <div className="dev-card-right">
                <div className="dev-stats">
                    <div className="rating">
                        <FiStar className="star-icon" /> <span>Новий проєкт</span>
                    </div>
                </div>

                <div className="dev-actions">
                    <Link to={`/profile/${developer.profile_id}`} className="btn btn-primary w-100" style={{ textAlign: 'center' }}>
                        Переглянути профіль
                    </Link>
                    <a href={developer.repoUrl} className="btn btn-outline w-100 mt-2">
                        <FiGithub className="icon-mr" /> Код на GitHub
                    </a>
                    <a href={developer.liveUrl} className="btn btn-outline w-100 mt-2">
                        <FiExternalLink className="icon-mr" /> Live Demo
                    </a>
                </div>
            </div>
        </div>
    );
};

export default DeveloperCard;