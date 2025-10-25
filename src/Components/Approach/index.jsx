import React from 'react';
import {
  LuCamera,
  LuUsers,
  LuBrain,
  LuShapes,
  LuSyringe,
  LuSparkles,
  LuTrendingUp,
  LuMessageSquare,
} from 'react-icons/lu';

import heroImg from '/Approach.png';
import styles from './Approach.module.css';

const Approach = () => {
  const topics = [
    {
      icon: <LuCamera />,
      text: 'Avaliação dos pacientes, indicações e fotos.',
    },
    { icon: <LuBrain />, text: 'Aula online sobre Neuroatendimento e Vendas' },
    { icon: <LuShapes />, text: 'Esvaziadores de gordura' },
    { icon: <LuSyringe />, text: 'Emptiers corporais' },
    { icon: <LuSparkles />, text: 'Bioestimuladores de colágeno' },
    {
      icon: <LuTrendingUp />,
      text: 'Bate-papo sobre tecnologias e tendências',
    },
    { icon: <LuMessageSquare />, text: 'Discussão de casos clínicos.' },
    {
      icon: <LuUsers />,
      text: 'Turmas com 2 médicos: foco e prática personalizada',
    },
  ];

  return (
    <section
      className={styles.approachContainer}
      aria-labelledby="approach-title"
    >
      <div className={styles.approachGrid}>
        <div className={styles.approachLeft}>
          <h2 id="approach-title" className={styles.approachTitle}>
            Abordagem HANDS ON
          </h2>

          <p className={styles.approachLead}>
            Você irá aprender toda a base teórica, entender as indicações
            clínicas e, principalmente, executar comigo, passo a passo, todos os
            procedimentos e o uso das tecnologias envolvidas.
          </p>
          <p className={styles.approachLead}>
            Ao final, você sairá seguro e preparado para aplicar e indicar os
            tratamentos com confiança e excelência.
          </p>

          <div className={styles.approachImageWrap}>
            <img
              src={heroImg}
              alt="Marcação das áreas de tratamento durante a sessão hands on"
              className={styles.approachImage}
              loading="lazy"
            />
          </div>
        </div>

        <div
          className={styles.approachRight}
          aria-label="Destaques do programa"
        >
          {topics.map((item, i) => (
            <div key={i} className={styles.approachPill}>
              <span className={styles.approachIcon} aria-hidden="true">
                {item.icon}
              </span>
              <span className={styles.approachPillText}>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Approach;
