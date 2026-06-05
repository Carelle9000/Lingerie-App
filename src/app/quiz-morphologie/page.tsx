import type { Metadata } from 'next'
import MorphologyQuiz from '@/components/quiz/MorphologyQuiz'

export const metadata: Metadata = {
  title: 'Quiz Morphologie',
  description: 'Trouvez votre lingerie parfaite en 4 étapes — notre quiz morphologie personnalise vos recommandations selon votre morphologie, vos mensurations et vos préférences.',
}

export default function QuizPage() {
  return (
    <>
      {/* Header */}
      <div className="pt-32 pb-12 bg-gradient-to-br from-bordeaux/5 via-rose-pale to-beige-ivoire border-b border-gray-100">
        <div className="container-max text-center">
          <p className="font-raleway text-xs font-semibold uppercase tracking-[0.3em] text-rose-poudre mb-3">
            Conseil personnalisé
          </p>
          <h1 className="font-playfair text-4xl md:text-5xl text-anthracite mb-4">
            Quiz Morphologie
          </h1>
          <p className="font-lato text-base text-anthracite/60 max-w-lg mx-auto leading-relaxed">
            En 4 questions, découvrez les pièces les plus adaptées à votre morphologie, vos occasions et vos goûts. Confidentiel et non obligatoire.
          </p>
        </div>
      </div>

      <section className="container-max py-16">
        <MorphologyQuiz />
      </section>
    </>
  )
}
