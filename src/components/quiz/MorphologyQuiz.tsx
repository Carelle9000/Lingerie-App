'use client'

import { useState } from 'react'
import { ChevronRight, ChevronLeft, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'
import { PRODUCTS } from '@/lib/mock-data'
import ProductCard from '@/components/products/ProductCard'

type Step = 1 | 2 | 3 | 4 | 'results'

interface QuizState {
  bustSize: string
  underbustSize: string
  cupPreference: string
  morphology: string
  occasions: string[]
  materials: string[]
}

const MORPHOLOGIES = [
  { value: 'petite-poitrine', label: 'Petite poitrine', desc: 'Bonnet A-B' },
  { value: 'poitrine-moyenne', label: 'Poitrine moyenne', desc: 'Bonnet C-D' },
  { value: 'forte-poitrine', label: 'Forte poitrine', desc: 'Bonnet E-H' },
  { value: 'post-partum', label: 'Post-partum', desc: 'Allaitement / confort' },
  { value: 'grande-taille', label: 'Grande taille', desc: '44 et plus' },
  { value: 'sport', label: 'Active / Sport', desc: 'Maintien renforcé' },
]

const OCCASIONS = [
  { value: 'quotidien', label: 'Quotidien' },
  { value: 'romantique', label: 'Romantique' },
  { value: 'sport', label: 'Sport' },
  { value: 'soiree', label: 'Soirée élégante' },
  { value: 'maternite', label: 'Maternité' },
  { value: 'confort', label: 'Confort absolu' },
]

const MATERIALS = [
  { value: 'dentelle', label: 'Dentelle', desc: 'Sensuel & élégant' },
  { value: 'microfibre', label: 'Microfibre', desc: 'Invisible & doux' },
  { value: 'coton', label: 'Coton bio', desc: 'Naturel & respirant' },
  { value: 'satin', label: 'Satin', desc: 'Luxueux & soyeux' },
  { value: 'bambou', label: 'Bambou éco', desc: 'Durable & frais' },
  { value: 'sport', label: 'Technique sport', desc: 'Maintien & évacuation' },
]

function ProgressBar({ step }: { step: number }) {
  const totalSteps = 4
  const percent = (step / totalSteps) * 100
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-2">
        <span className="font-raleway text-xs uppercase tracking-widest text-anthracite/50">
          Étape {step} sur {totalSteps}
        </span>
        <span className="font-raleway text-xs uppercase tracking-widest text-bordeaux">
          {Math.round(percent)}%
        </span>
      </div>
      <div className="w-full h-0.5 bg-gray-100">
        <div
          className="h-full bg-bordeaux transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}

export default function MorphologyQuiz() {
  const [step, setStep] = useState<Step>(1)
  const [state, setState] = useState<QuizState>({
    bustSize: '',
    underbustSize: '',
    cupPreference: '',
    morphology: '',
    occasions: [],
    materials: [],
  })

  const toggleMulti = (key: 'occasions' | 'materials', value: string) => {
    setState((prev) => {
      const arr = prev[key]
      return {
        ...prev,
        [key]: arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value],
      }
    })
  }

  const getRecommendations = () => {
    return PRODUCTS.filter((p) => {
      if (state.morphology === 'grande-taille') return p.category === 'grandes-tailles'
      if (state.occasions.includes('sport')) return p.subcategory === 'sport' || p.category === 'eco'
      if (state.materials.includes('coton') || state.materials.includes('bambou')) return p.badges.includes('eco')
      return p.badges.includes('bestseller') || p.isNew
    }).slice(0, 4)
  }

  if (step === 'results') {
    const recommended = getRecommendations()
    return (
      <div>
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-bordeaux/10 text-bordeaux px-4 py-2 mb-4">
            <Sparkles size={16} />
            <span className="font-raleway text-xs font-semibold uppercase tracking-widest">
              Votre sélection personnalisée
            </span>
          </div>
          <h2 className="font-playfair text-3xl md:text-4xl text-anthracite mb-4">
            {recommended.length} pièces sélectionnées pour vous
          </h2>
          <p className="font-lato text-sm text-anthracite/60 max-w-lg mx-auto leading-relaxed">
            Basé sur votre morphologie ({state.morphology.replace('-', ' ')}) et vos préférences, voici nos recommandations personnalisées.
          </p>
        </div>

        {recommended.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8">
            {recommended.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="text-center font-lato text-sm text-anthracite/50 py-12">
            Explorez notre catalogue complet pour découvrir toutes nos pièces.
          </p>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          <button
            onClick={() => setStep(1)}
            className="font-raleway text-xs uppercase tracking-widest text-anthracite/50 hover:text-bordeaux transition-colors underline underline-offset-4"
          >
            Recommencer le quiz
          </button>
          <a
            href="/collections"
            className="inline-flex items-center justify-center px-8 py-3 bg-bordeaux text-white font-raleway text-sm font-semibold uppercase tracking-widest hover:bg-bordeaux-dark transition-colors duration-300"
          >
            Voir tout le catalogue
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      <ProgressBar step={step as number} />

      {step === 1 && (
        <div className="animate-fade-in">
          <h2 className="font-playfair text-2xl md:text-3xl text-anthracite mb-2">
            Vos mensuration
          </h2>
          <p className="font-lato text-sm text-anthracite/60 mb-8 leading-relaxed">
            Ces informations nous permettent de vous recommander les tailles et coupes les plus adaptées. Elles restent strictement confidentielles.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
            <div>
              <label className="block font-raleway text-xs font-semibold uppercase tracking-widest text-anthracite mb-2">
                Tour de poitrine (cm)
              </label>
              <input
                type="number"
                placeholder="ex : 92"
                value={state.bustSize}
                onChange={(e) => setState((s) => ({ ...s, bustSize: e.target.value }))}
                className="input-field"
                min={60}
                max={150}
              />
            </div>
            <div>
              <label className="block font-raleway text-xs font-semibold uppercase tracking-widest text-anthracite mb-2">
                Tour sous-poitrine (cm)
              </label>
              <input
                type="number"
                placeholder="ex : 75"
                value={state.underbustSize}
                onChange={(e) => setState((s) => ({ ...s, underbustSize: e.target.value }))}
                className="input-field"
                min={55}
                max={130}
              />
            </div>
          </div>

          <p className="font-lato text-xs text-anthracite/50 mb-6">
            Pas de règle à portée de main ?{' '}
            <a href="/guide-des-tailles" className="text-bordeaux underline underline-offset-2">
              Consultez notre guide de mesure
            </a>
          </p>
        </div>
      )}

      {step === 2 && (
        <div className="animate-fade-in">
          <h2 className="font-playfair text-2xl md:text-3xl text-anthracite mb-2">
            Votre morphologie
          </h2>
          <p className="font-lato text-sm text-anthracite/60 mb-8">
            Choisissez le profil qui vous correspond le mieux.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {MORPHOLOGIES.map((m) => (
              <button
                key={m.value}
                onClick={() => setState((s) => ({ ...s, morphology: m.value }))}
                className={cn(
                  'text-left p-4 border transition-all duration-200',
                  state.morphology === m.value
                    ? 'border-bordeaux bg-rose-pale/50'
                    : 'border-gray-200 hover:border-rose-poudre'
                )}
              >
                <p className="font-raleway text-sm font-semibold text-anthracite">{m.label}</p>
                <p className="font-lato text-xs text-anthracite/50 mt-1">{m.desc}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="animate-fade-in">
          <h2 className="font-playfair text-2xl md:text-3xl text-anthracite mb-2">
            Vos occasions
          </h2>
          <p className="font-lato text-sm text-anthracite/60 mb-8">
            Sélectionnez toutes les occasions pour lesquelles vous cherchez de la lingerie.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {OCCASIONS.map((o) => (
              <button
                key={o.value}
                onClick={() => toggleMulti('occasions', o.value)}
                className={cn(
                  'py-4 px-3 text-center border font-raleway text-sm font-medium transition-all duration-200',
                  state.occasions.includes(o.value)
                    ? 'border-bordeaux bg-bordeaux text-white'
                    : 'border-gray-200 text-anthracite hover:border-rose-poudre hover:text-bordeaux'
                )}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="animate-fade-in">
          <h2 className="font-playfair text-2xl md:text-3xl text-anthracite mb-2">
            Vos préférences matières
          </h2>
          <p className="font-lato text-sm text-anthracite/60 mb-8">
            Quelle sensation recherchez-vous contre votre peau ?
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {MATERIALS.map((m) => (
              <button
                key={m.value}
                onClick={() => toggleMulti('materials', m.value)}
                className={cn(
                  'text-left p-4 border transition-all duration-200',
                  state.materials.includes(m.value)
                    ? 'border-bordeaux bg-rose-pale/50'
                    : 'border-gray-200 hover:border-rose-poudre'
                )}
              >
                <p className="font-raleway text-sm font-semibold text-anthracite">{m.label}</p>
                <p className="font-lato text-xs text-anthracite/50 mt-0.5">{m.desc}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Navigation buttons */}
      <div className="flex items-center justify-between mt-10 pt-6 border-t border-gray-100">
        <button
          onClick={() => setStep((s) => (s === 1 ? 1 : ((s as number) - 1) as Step))}
          disabled={step === 1}
          className="flex items-center gap-2 font-raleway text-xs uppercase tracking-widest text-anthracite/50 hover:text-anthracite disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft size={16} />
          Précédent
        </button>

        <button
          onClick={() => {
            if (step === 4) setStep('results')
            else setStep(((step as number) + 1) as Step)
          }}
          className="flex items-center gap-2 px-8 py-3 bg-bordeaux text-white font-raleway text-sm font-semibold uppercase tracking-widest hover:bg-bordeaux-dark transition-colors duration-300"
        >
          {step === 4 ? 'Voir mes recommandations' : 'Suivant'}
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  )
}
