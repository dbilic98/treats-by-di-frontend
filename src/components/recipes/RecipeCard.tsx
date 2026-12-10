import { useState } from 'react';
import { PLACEHOLDER_IMAGE } from '../../features/products/productImage';
import { DRAFT_BADGE_LABEL, type Recipe } from '../../content/recipes';
import styles from './RecipeCard.module.css';

type RecipeCardProps = {
  recipe: Recipe;
};

export function RecipeCard({ recipe }: RecipeCardProps) {
  const [imageSrc, setImageSrc] = useState(recipe.imageUrl);

  return (
    <article className={styles.card} aria-labelledby={`recept-${recipe.id}`}>
      <div className={styles.media}>
        <img
          className={styles.image}
          src={imageSrc}
          alt={recipe.imageAlt}
          width={640}
          height={420}
          loading="lazy"
          onError={() => {
            if (imageSrc !== PLACEHOLDER_IMAGE) {
              setImageSrc(PLACEHOLDER_IMAGE);
            }
          }}
        />
      </div>

      <div className={styles.body}>
        {recipe.status === 'draft' && (
          <p className={styles.draftBadge}>{DRAFT_BADGE_LABEL}</p>
        )}
        <h2 id={`recept-${recipe.id}`} className={styles.title}>
          {recipe.title}
        </h2>

        <h3 className={styles.sectionLabel}>Sastojci</h3>
        <ul className={styles.list}>
          {recipe.ingredients.map((ingredient) => (
            <li key={ingredient}>{ingredient}</li>
          ))}
        </ul>

        <h3 className={styles.sectionLabel}>Priprema</h3>
        <ol className={styles.list}>
          {recipe.preparation.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>
    </article>
  );
}
