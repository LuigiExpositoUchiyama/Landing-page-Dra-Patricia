import React from 'react';
import introImg from '/Intro.png';
import introMobile from '/IntroMobile.png'; // imagem para mobile
import styles from './Intro.module.css';

const Intro = () => {
  return (
    <div className={styles.introContainer}>
      <div className={styles.introGrid}>
        <div className={styles.introText}>
          <h1>Aprenda medicina estética com segurança e confiança.</h1>

          <p>
            Com a Dra. Patrícia Cavalcante, você terá acesso ao embasamento
            teórico e à prática dos principais procedimentos estéticos. No{' '}
            <strong>Hands On</strong>, turmas exclusivas de até 2 médicos
            garantem uma experiência personalizada e transformadora. Além disso,
            a aula estratégica de gestão e vendas mostra como posicionar seu
            consultório de forma premium e aumentar seus resultados.
          </p>

          <div className={styles.actions}>
            <a
              href="https://wa.me/5511957047874"
              className="btnPrimary"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Falar comigo no WhatsApp"
            >
              <div className={styles.contactButton}>
                <span>Quero participar do Hands On</span>
              </div>
            </a>
          </div>
        </div>

        <div className={styles.introImageContainer}>
          <picture>
            {/* A partir de 768px usa a imagem desktop */}
            <source media="(min-width: 768px)" srcSet={introImg} />
            {/* Se for menor que 768px, usa a imagem mobile */}
            <img
              src={introMobile}
              alt="Ilustração sobre medicina estética e aprendizado prático"
              className={styles.introImg}
              loading="lazy"
            />
          </picture>
        </div>
      </div>
    </div>
  );
};

export default Intro;
