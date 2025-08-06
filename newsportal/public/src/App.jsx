import React from 'react';
import Navbar from './components/Navbar';
import ArticleCard from './components/ArticleCard';
import './App.css';

const sampleArticles = [
  {
    title: 'नेपालको राजनीतिमा नयाँ मोड',
    image: 'https://via.placeholder.com/400x200?text=News+Image',
    summary: 'नेपालको राजनीतिमा हालसालै आएको परिवर्तनले देशको भविष्यमा गहिरो प्रभाव पार्नेछ।',
  },
  {
    title: 'खेलकुदमा ऐतिहासिक सफलता',
    image: 'https://via.placeholder.com/400x200?text=Sports+News',
    summary: 'नेपाली खेलाडीले अन्तर्राष्ट्रिय स्तरमा ऐतिहासिक सफलता हात पारेका छन्।',
  },
  {
    title: 'सूचना प्रविधिमा नयाँ युग',
    image: 'https://via.placeholder.com/400x200?text=Tech+News',
    summary: 'सूचना प्रविधिमा आएको नयाँ युगले समाजमा ठूलो परिवर्तन ल्याएको छ।',
  },
];

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <section className="articles-section">
          {sampleArticles.map((article, idx) => (
            <ArticleCard key={idx} {...article} />
          ))}
        </section>
      </main>
    </div>
  );
}

export default App;
