import PageLayout from '../components/PageLayout'
import SumazauHero from '../components/sumazau/SumazauHero'
import SumazauAbout from '../components/sumazau/SumazauAbout'
import SumazauQuiz from '../components/sumazau/SumazauQuiz'
import '../App.css'

export default function Sumazau() {
  return (
    <PageLayout>
      <SumazauHero />
      <SumazauAbout />
      <section id="sumazau-quiz" className="site-section pb-20">
        <div className="mb-10 text-center">
          <p className="site-eyebrow">Test your knowledge</p>
          <h2 className="site-heading mt-3">Sumazau Quiz</h2>
        </div>
        <SumazauQuiz />
      </section>
    </PageLayout>
  )
}
