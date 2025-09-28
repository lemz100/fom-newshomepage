import retroPc from '@/assets/images/image-retro-pcs.jpg';
import laptops from '@/assets/images/image-top-laptops.jpg';
import gaming from '@/assets/images/image-gaming-growth.jpg';
import styles from '@/assets/components/styles/Articles.module.css';

function Articles() {

  return (
    <section className={styles.articles}>
        <article className={styles.article}>
            <img src={retroPc} alt="retro pcs" />
            <span className={styles.articleInfo}>
                <p className={`${styles.num} tp3`}>01</p> 
                <p className={`${styles.title} tp5`}>Reviving Retro PCs</p>
                <p className={`${styles.text} tp6`}>What happens when old PCs are given modern upgrades?</p>
            </span>
        </article>
        <article className={styles.article}>
            <img src={laptops} alt="laptops" />
            <span className={`${styles.articleInfo} tp7`}>
                <p className={`${styles.num} tp3`}>02</p>
                <p className={`${styles.title} tp5`}>Top 10 Laptops of 2022</p>
                <p className={`${styles.text} tp6`}>Our best picks for various needs and budgets. </p>
            </span>
        </article>
        <article className={styles.article}>
            <img src={gaming} alt="gaming" />
            <span className={styles.articleInfo}>
                <p className={`${styles.num} tp3`}>03</p>
                <p className={`${styles.title} tp5`}>The Growth of Gaming</p>
                <p className={`${styles.text} tp6`}>How the pandemic has sparked fresh opportunities.</p>
                </span>
        </article>
    </section>
  );
}

export default Articles
