import pageStyles from '../app/styles/page.module.css';
import { useCart } from '../features/cart/useCart';
import { CartEmpty } from '../components/cart/CartEmpty';
import { CartLine } from '../components/cart/CartLine';
import { CartSummary } from '../components/cart/CartSummary';
import styles from './CartPage.module.css';

export function CartPage() {
  const { items, setQuantity, removeItem, clear, count, totalValue } = useCart();

  return (
    <section className={pageStyles.page} aria-labelledby="cart-heading">
      <div className={pageStyles.inner}>
        <header className={pageStyles.header}>
          <p className={pageStyles.eyebrow}>Vaš odabir</p>
          <h1 id="cart-heading" className={pageStyles.heading}>
            Košarica
          </h1>
          <p className={pageStyles.lead}>
            Ovdje su samo proizvodi koje ste odabrali. Promijenite količinu ili
            uklonite proizvod prije nastavka kupovine.
          </p>
        </header>

        {items.length === 0 ? (
          <CartEmpty />
        ) : (
          <div className={styles.layout}>
            <ul className={styles.items} aria-label="Proizvodi u košarici">
              {items.map((item) => (
                <CartLine
                  key={item.id}
                  item={item}
                  onQuantityChange={setQuantity}
                  onRemove={removeItem}
                />
              ))}
            </ul>
            <CartSummary count={count} totalValue={totalValue} onClear={clear} />
          </div>
        )}
      </div>
    </section>
  );
}
