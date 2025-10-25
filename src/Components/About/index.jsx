import React from 'react';
import { LuCheckCircle } from 'react-icons/lu'; // <-- ícone
import draImg from '/About.png';
import styles from './About.module.css';

const About = () => {
  return (
    <section className={styles.aboutContainer} aria-labelledby="about-title">
      <div className={styles.shell}>
        <div className={styles.grid}>
          {/* Foto */}
          <div className={styles.photoWrap}>
            <img
              src={draImg}
              alt="Foto da Dra. Patrícia Cavalcante"
              className={styles.photo}
              loading="lazy"
            />
          </div>

          {/* Painel de conteúdo */}
          <div className={styles.panel}>
            <div className={styles.header}>
              <h1 id="about-title" className={styles.title}>
                Dra. Patrícia Cavalcante
              </h1>
              {/* Subtítulo logo abaixo do nome */}
              <p className={styles.subtitle} aria-label="Especialidade">
                Médica Nutróloga
              </p>
            </div>

            <ul className={styles.list} aria-label="Credenciais">
              <li className={styles.listItem}>
                <LuCheckCircle className={styles.icon} aria-hidden="true" />
                <span>CRM|SP 152397 | REQ 94223 | REQ 81004 | REQ 81005</span>
              </li>
              <li className={styles.listItem}>
                <LuCheckCircle className={styles.icon} aria-hidden="true" />
                <span>
                  Formada em Medicina pela Faculdade de Medicina do ABC.
                </span>
              </li>
              <li className={styles.listItem}>
                <LuCheckCircle className={styles.icon} aria-hidden="true" />
                <span>
                  Residência em Clínica Médica pela Faculdade de Medicina do
                  ABC.
                </span>
              </li>
              <li className={styles.listItem}>
                <LuCheckCircle className={styles.icon} aria-hidden="true" />
                <span>Pós-graduada em Nutrologia pela ABRAN.</span>
              </li>
              <li className={styles.listItem}>
                <LuCheckCircle className={styles.icon} aria-hidden="true" />
                <span>Título em Nutrologia pela AMB e ABRAN.</span>
              </li>
              <li className={styles.listItem}>
                <LuCheckCircle className={styles.icon} aria-hidden="true" />
                <span>
                  Imersão em Emagrecimento e Obesidade pela Harvard Medical
                  School.
                </span>
              </li>
              <li className={styles.listItem}>
                <LuCheckCircle className={styles.icon} aria-hidden="true" />
                <span>
                  Formação em Medicina Funcional pelo Institute for Functional
                  Medicine.
                </span>
              </li>
              <li className={styles.listItem}>
                <LuCheckCircle className={styles.icon} aria-hidden="true" />
                <span>
                  Professora e Coordenadora de pós-graduação de Nutrologia da
                  Sanar-Cetrus.
                </span>
              </li>
            </ul>

            <p className={styles.highlight}>
              Dra. Patrícia irá ensinar você médico(a) a aplicar o conceito de
              medicina estética na prática!
            </p>

            {/* Botão igual ao do Intro */}
            <div className={styles.actions}>
              <a
                href="https://wa.me/5511957047874"
                className="btnPrimary"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Falar com a Dra. Patrícia no WhatsApp"
              >
                <div className={styles.contactButton}>
                  <span>Agendar minha vaga</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
