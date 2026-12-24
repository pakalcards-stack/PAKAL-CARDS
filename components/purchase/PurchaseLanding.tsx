import Image from 'next/image';
import Link from 'next/link';
import styles from './PurchaseLanding.module.css';
import polish from './PurchaseLandingPolish.module.css';
import PurchaseContact from './PurchaseContact';

const imageBase = '/images/pakal';

export default function PurchaseLanding({ business }: { business: boolean }) {
  return (
    <main className={styles.purchasePage}>
      <div className={styles.purchaseWrap}>
        <header className={styles.purchaseHeader}>
          <Link href="/">
            <Image src={`${imageBase}/pakal_logo.png`} width={160} height={110} className={styles.purchaseLogo} alt="פק״ל נהנים בכל דרך" />
          </Link>
          <nav className={styles.purchaseTabs} aria-label="סוג רכישה">
            <Link className={!business ? styles.active : ''} href="/purchase/private" aria-current={!business ? "page" : undefined}>רכישה פרטית</Link>
            <Link className={business ? styles.active : ''} href="/purchase/business" aria-current={business ? "page" : undefined}>רכישה עסקית</Link>
          </nav>
        </header>
        <section className={`${styles.purchaseHero} ${polish.hero}`}>
          <div className={styles.purchaseCopy}>
            <small>פק״ל • משחק קלפים ישראלי</small>
            <h1>{business ? 'הצוות שלכם. הדרך שלכם. פק״ל שלכם.' : 'פותחים חפיסה, יוצאים להרפתקה'}</h1>
            <p>{business ? 'מחפשים מתנה מקורית לעובדים ולצוותים? פק״ל מחבר בין משחק, מסלולים ישראליים וחוויות משותפות. ספרו לנו על הכמות ונחזור עם פרטים.' : 'פק״ל משלב משחק, טיולים וקלפי פעולה. מתנה מקורית למשפחה, לחברים ולכל מי שאוהב לגלות עוד פינה בארץ.'}</p>
            <a className={styles.purchaseButton} href="#order">{business ? 'בקשת הצעת מחיר' : 'אני רוצה פק״ל'} ←</a>
            <a className={`${styles.purchaseButton} ${styles.secondary}`} href="https://wa.me/972552500450" target="_blank" rel="noopener noreferrer">דברו איתנו</a>
          </div>
          <Image src={`${imageBase}/package_front.png`} alt="קופסת המשחק פק״ל" width={650} height={470} className={polish.heroImage} />
        </section>
        <section className={styles.purchaseFeatures}>
          <div className={`${styles.purchaseFeature} ${polish.featureCard}`}><h3>🎁 מתנה עם סיפור</h3><p>משחק שמביא את הטיולים אל השולחן.</p></div>
          <div className={`${styles.purchaseFeature} ${polish.featureCard}`}><h3>🎴 קלפי מסלול ופעולה</h3><p>נסיכים, מלכות ומשאבים במשחק אחד.</p></div>
          <div className={`${styles.purchaseFeature} ${polish.featureCard}`}><h3>💬 קשר ישיר</h3><p>בירור הזמנה והצעת מחיר בוואטסאפ.</p></div>
        </section>
        <section className={`${styles.purchaseShowcase} ${polish.showcase}`}>
          <div className={polish.showcaseIntro}>
            <span className={polish.eyebrow}>הרפתקה בכל חפיסה</span>
            <h2>המשחק שמאחורי הקלפים</h2>
            <p>קלפי הפעולה המקוריים מוסיפים הפתעות בדרך.</p>
          </div>
          <div className={polish.iconGallery} aria-label="סמלי המשחק">
            {[
              { name: 'traveler', alt: 'מטייל' },
              { name: 'hourglass', alt: 'שעון חול' },
              { name: 'water_drop', alt: 'טיפת מים' },
              { name: 'clover', alt: 'תלתן' },
              { name: 'camp_pot', alt: 'סיר שטח ומדורה' },
            ].map(({ name, alt }) => (
              <div className={polish.iconTile} key={name}>
                <Image src={`${imageBase}/${name}.png`} alt={alt} width={180} height={180} className={polish.iconImage} />
              </div>
            ))}
          </div>
        </section>
        <section id="order" className={`${styles.purchaseOrder} ${polish.order}`}>
          <div>
            <h2>{business ? 'בואו נתאים פק״ל לצוות שלכם' : 'מוכנים לצאת לדרך?'}</h2>
            <p>{business ? 'ספרו לנו על הארגון ועל הכמות המשוערת ונחזור עם פרטים.' : 'בחרו כמות ושלחו בקשת הזמנה ישירות לוואטסאפ.'}</p>
            <Image src={`${imageBase}/package_open.png`} alt="קופסת פק״ל פתוחה" width={500} height={350} className={polish.orderImage} />
          </div>
          <PurchaseContact business={business} />
        </section>
        <p className={styles.purchaseNote}>הזמנה ותיאום פרטים מתבצעים בוואטסאפ. אין חיוב מקוון בעמוד זה.</p>
      </div>
    </main>
  );
}
