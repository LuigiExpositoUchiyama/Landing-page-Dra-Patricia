import React from 'react';
import handsOnImg from '/HandsOn.png'; // imagem desktop
import handsOnMobile from '/HandsOnMobile.png'; // versão mobile (opcional)
import styles from './HandsOn.module.css';

const HandsOn = () => {
  return (
    <div className={styles.introContainer}>
      <div className={styles.introGrid}>
        <div className={styles.introText}>
          <h1>HANDS ON</h1>

          <p>
            “Criei o hands on para médicos que estão acompanhando{' '}
            <strong>
              esta alta demanda por procedimentos e tratamentos estéticos
              corporais.
            </strong>
          </p>
          <p>
            Nesse workshop eu vou ensinar como você pode se preparar para esta{' '}
            <strong>tendência</strong>, ampliar as{' '}
            <strong>possibilidades</strong> no seu consultório,{' '}
            <strong>aumentar seu ticket</strong> no atendimento e conseguir{' '}
            <strong>entregar resultados</strong> melhores e mais rápidos.
          </p>

          <p>
            E por isso, neste dia, eu vou ensinar tudo o que faço aqui na
            clínica, experiência completa, sem esconder nada, dividindo
            estratégias que deram certo e vários cases de sucesso.”
          </p>
        </div>

        <div className={styles.introImageContainer}>
          <picture>
            <source media="(min-width: 1024px)" srcSet={handsOnImg} />
            <img
              src={handsOnMobile || handsOnImg}
              alt="Conteúdo do Hands On de procedimentos e tratamentos estéticos corporais"
              className={styles.introImg}
              loading="lazy"
            />
          </picture>
        </div>
      </div>
    </div>
  );
};

export default HandsOn;
