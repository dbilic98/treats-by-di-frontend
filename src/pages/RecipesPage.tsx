import pageStyles from '../app/styles/page.module.css';
import { recipes as defaultRecipes, type Recipe } from '../content/recipes';
import { RecipeCard } from '../components/recipes/RecipeCard';

type RecipesPageProps = {
  items?: readonly Recipe[];
};

export function RecipesPage({ items = defaultRecipes }: RecipesPageProps) {
  return (
    <section className={pageStyles.page} aria-labelledby="recipes-heading">
      <div className={pageStyles.inner}>
        <header className={pageStyles.header}>
          <p className={pageStyles.eyebrow}>Recepti</p>
          <h1 id="recipes-heading" className={pageStyles.heading}>
            Recepti
          </h1>
          <p className={pageStyles.lead}>
            Jednostavne ideje za doručak i međuobrok. Objavljujemo samo recepte koje
            je vlasnica odobrila.
          </p>
        </header>

        {items.length === 0 ? (
          <div className={pageStyles.panel}>
            <p className={pageStyles.pendingBadge}>Sadržaj čeka odobrenje</p>
            <h2 className={pageStyles.panelHeading}>Recepti uskoro</h2>
            <p className={pageStyles.lead}>
              Ovdje će se naći odobreni recepti s fotografijama, sastojcima i
              pripremom.
            </p>
          </div>
        ) : (
          <ul className={pageStyles.list} aria-label="Recepti">
            {items.map((recipe) => (
              <li key={recipe.id}>
                <RecipeCard recipe={recipe} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
