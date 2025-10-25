import React from 'react';
import styles from './Opportunity.module.css';
import photo from '/Opportunity.png';

const Opportunity = () => {
  return (
    <section className={styles.opportunityContainer}>
      <div className={styles.opportunityGrid}>
        {/* Coluna Esquerda - imagem */}
        <div className={styles.imageWrap}>
          <img
            src={photo}
            alt="Patrícia Cavalcante convidando para o Hands On"
            className={styles.image}
            loading="lazy"
          />
        </div>

        {/* Coluna Direita - texto + botão + subtítulo */}
        <div className={styles.textWrap}>
          <h2 className={styles.title}>Não perca essa oportunidade!</h2>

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

          <p className={styles.subtitle}>
            Aguardo por você no próximo <strong>Hands On!!</strong>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Opportunity;
