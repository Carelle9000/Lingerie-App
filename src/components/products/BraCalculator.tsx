'use client'

import { useState } from 'react'
import { calculateBraSize } from '@/lib/utils'

export default function BraCalculator() {
  const [bust, setBust] = useState('')
  const [underbust, setUnderbust] = useState('')
  const [result, setResult] = useState('')

  const calculate = () => {
    const b = parseInt(bust)
    const u = parseInt(underbust)
    if (b && u && b > u) {
      setResult(calculateBraSize(b, u))
    }
  }

  return (
    <div className="bg-rose-pale/30 border border-rose-poudre/20 p-6 md:p-8">
      <h3 className="font-playfair text-xl text-anthracite mb-2">Calculateur de taille soutien-gorge</h3>
      <p className="font-lato text-sm text-anthracite/60 mb-6 leading-relaxed">
        Mesurez avec un mètre ruban. Tour de poitrine = en passant par la pointe des seins. Sous-poitrine = juste sous les seins.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
        <div>
          <label className="block font-raleway text-xs font-semibold uppercase tracking-widest text-anthracite mb-2">
            Tour de poitrine (cm)
          </label>
          <input
            type="number"
            placeholder="ex : 93"
            value={bust}
            onChange={(e) => setBust(e.target.value)}
            className="input-field"
            min={70}
            max={160}
          />
        </div>
        <div>
          <label className="block font-raleway text-xs font-semibold uppercase tracking-widest text-anthracite mb-2">
            Tour sous-poitrine (cm)
          </label>
          <input
            type="number"
            placeholder="ex : 76"
            value={underbust}
            onChange={(e) => setUnderbust(e.target.value)}
            className="input-field"
            min={55}
            max={130}
          />
        </div>
      </div>
      <button
        onClick={calculate}
        disabled={!bust || !underbust}
        className="w-full py-3 bg-bordeaux text-white font-raleway text-sm font-semibold uppercase tracking-widest hover:bg-bordeaux-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Calculer ma taille
      </button>
      {result && (
        <div className="mt-5 text-center bg-white border border-bordeaux/20 py-5">
          <p className="font-lato text-sm text-anthracite/60 mb-2">Votre taille estimée</p>
          <p className="font-playfair text-4xl text-bordeaux font-light">{result}</p>
          <p className="font-lato text-xs text-anthracite/40 mt-3 leading-relaxed">
            Si vous êtes entre deux tailles, prenez la taille supérieure. En cas de doute, contactez notre équipe.
          </p>
        </div>
      )}
    </div>
  )
}
