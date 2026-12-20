import { useGsapReveal } from './hooks/useGsapReveal'
import { PageLoader } from './components/ui/PageLoader'
import { HeroSection } from './components/sections/HeroSection'
import { ConcreteJungleSection } from './components/sections/ConcreteJungleSection'
import { PolicyIntroSection } from './components/sections/PolicyIntroSection'
import { ConceptSection } from './components/sections/ConceptSection'
import { ProgressSection } from './components/sections/ProgressSection'
import { PivotSection } from './components/sections/PivotSection'
import { ChallengeSection } from './components/sections/ChallengeSection'
import { ResponseSection } from './components/sections/ResponseSection'
import { SynthesisSection } from './components/sections/SynthesisSection'
import { ReferencesSection } from './components/sections/ReferencesSection'
import { FooterSection } from './components/sections/FooterSection'

export default function App() {
  const scope = useGsapReveal<HTMLDivElement>()

  return (
    <>
      <PageLoader />
      <div ref={scope}>
        <main>
          <HeroSection />
          <ConcreteJungleSection />
          <PolicyIntroSection />
          <ConceptSection />
          <ProgressSection />
          <PivotSection />
          <ChallengeSection />
          <ResponseSection />
          <SynthesisSection />
          <ReferencesSection />
        </main>
        <FooterSection />
      </div>
    </>
  )
}
