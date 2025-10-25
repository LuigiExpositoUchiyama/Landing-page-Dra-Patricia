import React from 'react';
import { LuCheckSquare } from 'react-icons/lu';
import styles from './Investment.module.css';

const columns = [
  {
    title: 'Aula Teórica',
    mode: 'online',
    text: `Embasamento técnico por trás dos protocolos: desde a escolha dos produtos e diluições, até as indicações, principais queixas tratadas e critérios de segurança. 
Além disso, aborda precificação estratégica, posicionamento profissional e construção de valor para cada procedimento — preparando o médico para uma prática segura, eficiente e rentável.`,
  },
  {
    title: 'Hands On',
    mode: 'presencial',
    text: `O Hands On é uma imersão prática e intensa ao lado da Dra. Patrícia Cavalcante.
Os alunos colocam literalmente a mão nos procedimentos, aprendendo e aperfeiçoando técnicas com segurança. Mesmo para quem está iniciando na estética, o embasamento é completo — você sai preparado(a) para aplicar tudo com confiança. 
Um dia inteiro de trocas e aprendizados.`,
  },
  {
    title: 'Aula sobre Vendas',
    mode: 'online',
    text: `Aula de gestão médica com Daniele Rosseto, Head em Comercial e Qualidade: imersão estratégica em neuroatendimento, experiência do paciente e técnicas de venda (SPIN Selling).
Foco em posicionamento premium e precificação inteligente para transformar cada consulta em uma jornada memorável — com valor percebido e alta conversão. Aula para médicos e equipes de atendimento/comercial.`,
  },
];

const perks = [
  'Grupo no WhatsApp para dúvidas e esclarecimentos.',
  'Material didático com indicações de compras.',
  'Discussão de casos clínicos.',
];

const Investment = () => {
  return (
    <section
      className={styles.investmentContainer}
      aria-labelledby="investment-title"
    >
      <header className={styles.investmentHeader}>
        <h1 id="investment-title" className={styles.investmentTitle}>
          Investimento
        </h1>
      </header>

      <div className={styles.investmentGrid}>
        {columns.map((c, i) => (
          <article key={i} className={styles.investmentCard}>
            <h3 className={styles.cardTitle}>{c.title}</h3>
            <p className={styles.cardMode}>{c.mode}</p>
            <p className={styles.cardText}>{c.text}</p>
          </article>
        ))}
      </div>

      <div className={styles.investmentFooter}>
        <ul className={styles.perksList} aria-label="Benefícios inclusos">
          {perks.map((p, i) => (
            <li key={i} className={styles.perkItem}>
              <LuCheckSquare className={styles.perkIcon} aria-hidden="true" />
              <span>{p}</span>
            </li>
          ))}
        </ul>

        {/* CARD DE PREÇO (novo) */}
        <div className={styles.priceBlock}>
          <div
            className={styles.pricePanel}
            role="note"
            aria-label="Opções de pagamento"
          >
            <div className={styles.priceTop}>
              <div className={styles.installment}>
                <span className={styles.currency}>R$</span>
                <span className={styles.amount}>3.125</span>
                <span className={styles.times}>x 8</span>
              </div>
              <span className={styles.badge}>sem juros</span>
            </div>

            <div className={styles.separator} />

            <div className={styles.cashLine}>
              <span className={styles.cashOff}>5% de desconto à vista</span>
              <span className={styles.cashValue}>R$ 23.750</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Investment;
