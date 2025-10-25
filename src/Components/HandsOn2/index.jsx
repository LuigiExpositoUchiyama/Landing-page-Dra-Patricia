import React from 'react';
import handsOnImg from '/HandsOn2.png'; // imagem única
import styles from './HandsOn2.module.css';

const HandsOn2 = () => {
  return (
    <div className={styles.introContainer}>
      <div className={styles.introGrid}>
        {/* Imagem à esquerda */}
        <div className={styles.introImageContainer}>
          <img
            src={handsOnImg}
            alt="Hands On exclusivo para médicos"
            className={styles.introImg}
            loading="lazy"
          />
        </div>

        {/* Texto à direita */}
        <div className={styles.introText}>
          <p>
            “Depois de testar diversos formatos – desde grupos maiores com 16
            médicos até treinamentos individuais – cheguei ao modelo ideal:
            <br />
            <strong>HANDS ON: APENAS DOIS MÉDICOS POR TURMA!</strong>
          </p>

          <p>
            Esse formato permite uma experiência muito mais interativa e
            personalizada, ajustando a programação conforme os conhecimentos
            prévios e os resultados que cada um deseja alcançar para seus
            pacientes.
          </p>

          <p>
            O resultado? Uma experiência <strong>EXCLUSIVA</strong>, onde
            consigo entregar o meu melhor e finalizar com a sensação de missão
            cumprida!
          </p>

          <p>
            E, o mais importante, você médico sairá{' '}
            <strong>SEGURO E CONFIANTE E TOTALMENTE PREPARADO</strong> para
            aplicar tudo que o que irá aprender.!
          </p>

          {/* Botão agora só aqui */}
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
      </div>
    </div>
  );
};

export default HandsOn2;
