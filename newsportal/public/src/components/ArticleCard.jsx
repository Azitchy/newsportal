import React from 'react';
import './ArticleCard.css';

const ArticleCard = ({ title, image, summary }) => {
  return (
    <div className="article-card">
      <img src={image} alt={title} className="article-image" />
      <div className="article-content">
        <h3>{title}</h3>
        <p>{summary}</p>
        <button className="read-more">Read More</button>
      </div>
    </div>
  );
};

export default ArticleCard;
