import React, { useEffect, useRef } from 'react';
import styles from './Feedbacks.module.css';

const Star = ({ filled }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    aria-hidden="true"
    focusable="false"
    className={filled ? styles.feedbacksStarFilled : styles.feedbacksStarEmpty}
  >
    <path d="M12 17.27l-5.4 3.26 1.44-6.19L3 9.74l6.3-.54L12 3.5l2.7 5.7 6.3.54-5.04 4.6 1.44 6.19z" />
  </svg>
);

const Rating = ({ value = 5, max = 5, label = 'Avaliação' }) => (
  <div
    className={styles.feedbacksStars}
    role="img"
    aria-label={`${label}: ${value} de ${max}`}
  >
    {Array.from({ length: max }).map((_, i) => (
      <Star key={i} filled={i < value} />
    ))}
  </div>
);

const feedbacks = [
  {
    name: 'Dra. Larissa Luana',
    text: 'Estar aqui superou minhas expectativas. Mais do que técnica, vivemos uma troca riquíssima sobre casos clínicos reais. Foi um dos melhores investimentos que já fiz. Saio segura, preparada e animada para aplicar tudo na prática já na próxima semana!',
  },
  {
    name: 'Dr. Alceu Rezende',
    text: 'Estar no HANDS ON com a Dra. Patrícia foi sensacional, ela nos ensina o “pulo do gato” para conseguirmos nos aprimorar ainda mais nos atendimentos! Valeu demais estar aqui!',
  },
  {
    name: 'Dr. Dandara Turetta',
    text: 'O Hands-On foi muito além do programado: adaptamos os conteúdos às minhas necessidades e mergulhamos em uma troca profunda sobre tecnologia e estratégias de emagrecimento. Um dia especial, transformador e altamente aplicável na prática clínica.',
  },
];

const Feedbacks = () => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.volume = 0.5; // define volume no meio (0 a 1)
    }
  }, []);

  return (
    <section className={styles.feedbacksContainer}>
      <div className={styles.feedbacksGrid}>
        {/* Coluna Esquerda: título + cards */}
        <div className={styles.feedbacksLeft}>
          <h1 className={styles.feedbacksTitle}>Feedbacks</h1>

          <div className={styles.feedbacksCards}>
            {feedbacks.map((fb, idx) => (
              <article key={idx} className={styles.feedbacksCard}>
                <h3 className={styles.feedbacksPerson}>{fb.name}</h3>
                <Rating value={5} />
                <p className={styles.feedbacksText}>{fb.text}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Coluna Direita: título + vídeo */}
        <aside className={styles.feedbacksRight}>
          <div className={styles.feedbacksVideoSection}>
            <h2 className={styles.feedbacksVideoTitle}>
              Assista nosso depoimento!
            </h2>

            <div className={styles.feedbacksVideoWrapper}>
              <video ref={videoRef} controls>
                <source src="/Depoimento.mp4" type="video/mp4" />
                Seu navegador não suporta vídeo HTML5.
              </video>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default Feedbacks;
