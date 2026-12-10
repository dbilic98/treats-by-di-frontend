import { Hero } from '../components/hero/Hero';
import { GranolaPreview } from '../components/home/GranolaPreview';
import { RecipesTeaser } from '../components/home/RecipesTeaser';
import type { HeroCopy } from '../content/heroCopy';

type HomePageProps = {
  heroCopy?: HeroCopy | null;
};

export function HomePage({ heroCopy }: HomePageProps) {
  return (
    <>
      <Hero copy={heroCopy} />
      <GranolaPreview />
      <RecipesTeaser />
    </>
  );
}
