import HomeDrop from '@/components/HomeDrop';
import LandingEffects from '@/components/LandingEffects';
import { HERO_HTML, REST_HTML } from './landing-markup';

export default function Home() {
  return (
    <>
      {/* The landing is static markup brought to life by LandingEffects (plain DOM, cleaned up on unmount).
          The product grid sits right under the hero and is a normal React component. */}
      <div className="landing" dangerouslySetInnerHTML={{ __html: HERO_HTML }} />
      <HomeDrop />
      <div className="landing" dangerouslySetInnerHTML={{ __html: REST_HTML }} />
      <LandingEffects />
    </>
  );
}
