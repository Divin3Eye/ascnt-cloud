import LandingEffects from '@/components/LandingEffects';
import { LANDING_HTML } from './landing-markup';

export default function Home() {
  return (
    <>
      {/* The landing is static markup brought to life by LandingEffects (plain DOM, cleaned up on unmount). */}
      <div className="landing" dangerouslySetInnerHTML={{ __html: LANDING_HTML }} />
      <LandingEffects />
    </>
  );
}
