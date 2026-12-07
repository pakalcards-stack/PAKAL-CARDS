import Image from 'next/image';
import Link from 'next/link';
import styles from './PurchaseLanding.module.css';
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
          <nav className={styles.purchaseTabs}>
            <Link className={!business ? styles.active : ''} href="/purchase/private">רכישה פרטית</Link>
            <Link className={business ? styles.active : ''} href="/purchase/business">רכישה עסקית</Link>
          </nav>
        </header>
        <section className={styles.purchaseHero}>
          <div className={styles.purchaseCopy}>
            <small>פק״ל • משחק קלפים ישראלי</small>
            <h1>{business ? 'הצוות שלכם. הדרך שלכם. פק״ל שלכם.' : 'פותחים חפיסה, יוצאים להרפתקה'}</h1>
            <p>{business ? 'מחפשים מתנה מקורית לעובדים ולצוותים? פק״ל מחבר בין משחק, מסלולים ישראליים וחוויות משותפות. ספרו לנו על הכמות ונחזור עם פרטים.' : 'פק״ל משלב משחק, טיולים וקלפי פעולה. מתנה מקורית למשפחה, לחברים ולכל מי שאוהב לגלות עוד פינה בארץ.'}</p>
            <a className={styles.purchaseButton} href="#order">{business ? 'בקשת הצעת מחיר' : 'אני רוצה פק״ל'} ←</a>
            <a className={`${styles.purchaseButton} ${styles.secondary}`} href="https://wa.me/972552500450" target="_blank" rel="noopener noreferrer">דברו איתנו</a>
          </div>
          <Image src={`${imageBase}/package_front.png`} alt="קופסת המשחק פק״ל" width={540} height={390} style={{ width: "min(100%, 540px)", height: "auto", maxHeight: 390, objectFit: "contain", justifySelf: "center" }} />
        </section>
        <section className={styles.purchaseFeatures}>
          <div className={styles.purchaseFeature}><h3>🎁 מתנה עם סיפור</h3><p>משחק שמביא את הטיולים אל השולחן.</p></div>
          <div className={styles.purchaseFeature}><h3>🎴 קלפי מסלול ופעולה</h3><p>נסיכים, מלכות ומשאבים במשחק אחד.</p></div>
          <div className={styles.purchaseFeature}><h3>💬 קשר ישיר</h3><p>בירור הזמנה והצעת מחיר בוואטסאפ.</p></div>
        </section>
        <section className={styles.purchaseShowcase} style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-around", gap: 18 }}>
          <div><h2>המשחק שמאחורי הקלפים</h2><p>קלפי הפעולה המקוריים מוסיפים הפתעות בדרך.</p></div>
          <Image src={`${imageBase}/traveler.png`} alt="אייקון המטייל של פק״ל" width={150} height={210} style={{ width: 150, height: 210, objectFit: "contain" }} />
          <Image src={`${imageBase}/hourglass.png`} alt="אייקון שעון החול של פק״ל" width={150} height={210} style={{ width: 150, height: 210, objectFit: "contain" }} />
          <Image src={`${imageBase}/water_drop.png`} alt="טיפת מים" width={150} height={210} style={{ width: 150, height: 210, objectFit: "contain" }} />
          <Image src={`${imageBase}/clover.png`} alt="תלתן ירוק" width={150} height={210} style={{ width: 150, height: 210, objectFit: "contain" }} />
          <Image src={`${imageBase}/camp_pot.png`} alt="סיר שטח על מדורה" width={150} height={210} style={{ width: 150, height: 210, objectFit: "contain" }} />
        </section>
        <section id="order" className={styles.purchaseOrder} style={{ backgroundColor: "#e8d9b9" }}>
          <div>
            <h2>{business ? 'בואו נתאים פק״ל לצוות שלכם' : 'מוכנים לצאת לדרך?'}</h2>
            <p>{business ? 'ספרו לנו על הארגון ועל הכמות המשוערת ונחזור עם פרטים.' : 'בחרו כמות ושלחו בקשת הזמנה ישירות לוואטסאפ.'}</p>
            <Image src={`${imageBase}/package_open.png`} alt="קופסת פק״ל פתוחה" width={500} height={350} />
          </div>
          <PurchaseContact business={business} />
        </section>
        <p className={styles.purchaseNote}>הזמנה ותיאום פרטים מתבצעים בוואטסאפ. אין חיוב מקוון בעמוד זה.</p>
      </div>
    </main>
  );
}
