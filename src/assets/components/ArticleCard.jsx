import styles from './styles/ArticleCard.module.css';

function ArticleCard() {

  return (
    <section className={styles.articleCard}>
        <p className={`${styles.heading} tp3`}>New </p>
        <section className={styles.articleList}>
            <article className={styles.article}>
                <p className={`${styles.title} tp4`}>Hydrogen VS Electric Cars</p>
                <p className={`${styles.text} tp6`}>Will hydrogen-fueled cars ever catch up to EVs?</p>
            </article>
            <div className="divider"></div>
            <article className={styles.article}>
                <p className={`${styles.title} tp4`}>The Downsides of AI Artistry </p>
                <p className={`${styles.text} tp6`}>What are the possible adverse effects of on-demand AI image generation?</p>
            </article>
            <div className="divider"></div>
            <article className={styles.article}>
                <p className={`${styles.title} tp4`}>Is VC Funding Drying Up?</p>
                <p className={`${styles.text} tp6`}>Private funding by VC firms is down 50% YOY. We take a look at what that means.</p>
            </article>
        </section>
    </section>
  );
}

export default ArticleCard;
