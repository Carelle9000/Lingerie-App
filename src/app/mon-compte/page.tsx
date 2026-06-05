'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Heart, Star, Gift, ChevronRight, LogOut, Settings, ShoppingBag } from 'lucide-react'
import { FEATURED_PRODUCTS } from '@/lib/mock-data'
import { formatPrice } from '@/lib/utils'
import SafeImage from '@/components/ui/SafeImage'

type View = 'login' | 'register' | 'dashboard'

const MOCK_USER = {
  prenom: 'Sophie',
  email: 'sophie@exemple.fr',
  taille: '85C',
  pointsFidelite: 127,
  palier: 'Or',
  prochainPalier: 'Platinum',
  pointsRestants: 173,
}

const MOCK_ORDERS = [
  { date: '15 nov. 2025', ref: '#EL-2025-0847', produit: 'Balconnet Dentelle Bordeaux', montant: 48, statut: 'Livré' },
  { date: '02 sept. 2025', ref: '#EL-2025-0621', produit: 'Shorty Coton Bio Naturel × 2', montant: 44, statut: 'Livré' },
  { date: '18 juin 2025', ref: '#EL-2025-0394', produit: 'Ensemble Satin Nude', montant: 89, statut: 'Livré' },
]

function LoginForm({ onLogin, onSwitch }: { onLogin: () => void; onSwitch: () => void }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  return (
    <div className="max-w-md mx-auto">
      <div className="text-center mb-10">
        <h1 className="font-playfair text-3xl text-anthracite mb-2">Connexion</h1>
        <p className="font-lato text-sm text-anthracite/50">Accédez à votre espace personnel</p>
      </div>
      <form onSubmit={(e) => { e.preventDefault(); onLogin() }} className="space-y-5">
        <div>
          <label className="block font-raleway text-xs font-semibold uppercase tracking-widest text-anthracite mb-2">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="votre@email.com"
            className="input-field"
            required
          />
        </div>
        <div>
          <label className="block font-raleway text-xs font-semibold uppercase tracking-widest text-anthracite mb-2">
            Mot de passe
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="input-field"
            required
          />
        </div>
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" className="accent-bordeaux" />
            <span className="font-lato text-xs text-anthracite/60">Se souvenir de moi</span>
          </label>
          <button type="button" className="font-lato text-xs text-bordeaux hover:text-bordeaux-dark transition-colors underline underline-offset-2">
            Mot de passe oublié ?
          </button>
        </div>
        <button
          type="submit"
          className="w-full py-4 bg-bordeaux text-white font-raleway text-sm font-semibold uppercase tracking-widest hover:bg-bordeaux-dark transition-colors"
        >
          Se connecter
        </button>
      </form>
      <p className="text-center mt-6 font-lato text-sm text-anthracite/50">
        Pas encore de compte ?{' '}
        <button onClick={onSwitch} className="text-bordeaux hover:text-bordeaux-dark transition-colors underline underline-offset-2">
          Créer un compte
        </button>
      </p>
      <p className="text-center mt-3 font-lato text-xs text-anthracite/30">
        Démo : cliquez sur &ldquo;Se connecter&rdquo; pour voir le tableau de bord
      </p>
    </div>
  )
}

function RegisterForm({ onLogin, onSwitch }: { onLogin: () => void; onSwitch: () => void }) {
  return (
    <div className="max-w-md mx-auto">
      <div className="text-center mb-10">
        <h1 className="font-playfair text-3xl text-anthracite mb-2">Créer un compte</h1>
        <p className="font-lato text-sm text-anthracite/50">Rejoignez notre communauté</p>
      </div>
      <form onSubmit={(e) => { e.preventDefault(); onLogin() }} className="space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-raleway text-xs font-semibold uppercase tracking-widest text-anthracite mb-2">Prénom</label>
            <input type="text" placeholder="Prénom" className="input-field" />
          </div>
          <div>
            <label className="block font-raleway text-xs font-semibold uppercase tracking-widest text-anthracite mb-2">Nom</label>
            <input type="text" placeholder="Nom (optionnel)" className="input-field" />
          </div>
        </div>
        <div>
          <label className="block font-raleway text-xs font-semibold uppercase tracking-widest text-anthracite mb-2">Email</label>
          <input type="email" required placeholder="votre@email.com" className="input-field" />
        </div>
        <div>
          <label className="block font-raleway text-xs font-semibold uppercase tracking-widest text-anthracite mb-2">Mot de passe</label>
          <input type="password" required placeholder="8 caractères minimum" className="input-field" />
        </div>
        <div>
          <label className="block font-raleway text-xs font-semibold uppercase tracking-widest text-anthracite mb-2">
            Votre taille habituelle <span className="font-normal normal-case text-anthracite/40 tracking-normal">(optionnel)</span>
          </label>
          <input type="text" placeholder="ex : 85C, L, 42..." className="input-field" />
        </div>
        <div className="flex items-start gap-3">
          <input type="checkbox" required className="mt-1 accent-bordeaux" id="cgv" />
          <label htmlFor="cgv" className="font-lato text-xs text-anthracite/60 leading-relaxed cursor-pointer">
            J&apos;accepte les <Link href="/cgv" className="text-bordeaux underline underline-offset-2">CGV</Link> et la <Link href="/confidentialite" className="text-bordeaux underline underline-offset-2">politique de confidentialité</Link>
          </label>
        </div>
        <button type="submit" className="w-full py-4 bg-bordeaux text-white font-raleway text-sm font-semibold uppercase tracking-widest hover:bg-bordeaux-dark transition-colors">
          Créer mon compte
        </button>
      </form>
      <p className="text-center mt-6 font-lato text-sm text-anthracite/50">
        Déjà un compte ?{' '}
        <button onClick={onSwitch} className="text-bordeaux underline underline-offset-2">Se connecter</button>
      </p>
    </div>
  )
}

function Dashboard({ onLogout }: { onLogout: () => void }) {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Entête */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-playfair text-3xl text-anthracite">Bonjour, {MOCK_USER.prenom} ✦</h1>
          <p className="font-lato text-sm text-anthracite/50 mt-1">{MOCK_USER.email}</p>
        </div>
        <button
          onClick={onLogout}
          className="flex items-center gap-2 font-raleway text-xs uppercase tracking-widest text-anthracite/40 hover:text-bordeaux transition-colors"
        >
          <LogOut size={14} />
          Déconnexion
        </button>
      </div>

      {/* Palier fidélité */}
      <div className="bg-gradient-to-r from-anthracite via-bordeaux-dark to-bordeaux p-6 md:p-8 text-white">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <p className="font-raleway text-xs uppercase tracking-widest text-or-doux mb-1">Palier {MOCK_USER.palier}</p>
            <p className="font-playfair text-3xl">{MOCK_USER.pointsFidelite} points</p>
            <p className="font-lato text-sm text-white/60 mt-1">
              Plus que {MOCK_USER.pointsRestants} points pour atteindre le palier {MOCK_USER.prochainPalier}
            </p>
            <div className="mt-3 w-48 h-1.5 bg-white/20">
              <div
                className="h-full bg-or-doux"
                style={{ width: `${(MOCK_USER.pointsFidelite / 300) * 100}%` }}
              />
            </div>
          </div>
          <Link href="/fidelite" className="font-raleway text-xs uppercase tracking-widest text-or-doux hover:text-white transition-colors underline underline-offset-2">
            Voir les avantages →
          </Link>
        </div>
      </div>

      {/* Grille widgets */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Ma taille */}
        <div className="border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Settings size={16} className="text-bordeaux" strokeWidth={1.5} />
              <span className="font-raleway text-xs uppercase tracking-widest text-anthracite">Ma taille</span>
            </div>
            <button className="font-lato text-xs text-bordeaux hover:text-bordeaux-dark transition-colors">Modifier</button>
          </div>
          <p className="font-playfair text-4xl text-bordeaux font-light">{MOCK_USER.taille}</p>
          <p className="font-lato text-xs text-anthracite/40 mt-1">Utilisée pour les recommandations</p>
          <Link href="/guide-des-tailles" className="inline-block mt-3 font-raleway text-[10px] uppercase tracking-widest text-bordeaux/60 hover:text-bordeaux transition-colors">
            Recalculer →
          </Link>
        </div>

        {/* Wishlist */}
        <div className="border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Heart size={16} className="text-bordeaux" strokeWidth={1.5} />
              <span className="font-raleway text-xs uppercase tracking-widest text-anthracite">Wishlist</span>
            </div>
            <Link href="/mon-compte/wishlist" className="font-lato text-xs text-bordeaux hover:text-bordeaux-dark transition-colors">
              Voir tout
            </Link>
          </div>
          <p className="font-playfair text-4xl text-bordeaux font-light">3</p>
          <p className="font-lato text-xs text-anthracite/40 mt-1">Articles sauvegardés</p>
          <p className="font-lato text-xs text-green-600 mt-2">1 article de retour en stock !</p>
        </div>

        {/* Cadeau anniversaire */}
        <div className="border border-or-doux/30 bg-or-doux/5 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Gift size={16} className="text-or-doux" strokeWidth={1.5} />
            <span className="font-raleway text-xs uppercase tracking-widest text-anthracite">Anniversaire</span>
          </div>
          <p className="font-playfair text-2xl text-or-doux font-light">Bon de 20€</p>
          <p className="font-lato text-xs text-anthracite/40 mt-1">Activé le mois de votre anniversaire</p>
          <button className="mt-3 font-raleway text-[10px] uppercase tracking-widest text-anthracite/40 hover:text-anthracite transition-colors">
            Mettre à jour ma date →
          </button>
        </div>
      </div>

      {/* Recommandations personnalisées */}
      <div className="border-t border-gray-100 pt-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-playfair text-xl text-anthracite">Sélectionné pour vous en {MOCK_USER.taille}</h2>
          <Link href="/collections" className="font-raleway text-xs uppercase tracking-widest text-bordeaux hover:text-bordeaux-dark transition-colors">
            Voir tout
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {FEATURED_PRODUCTS.slice(0, 4).map((product) => (
            <Link key={product.id} href={`/produits/${product.slug}`} className="group">
              <div className="relative aspect-[3/4] bg-rose-pale/20 overflow-hidden mb-2">
                <SafeImage
                  src={product.images[0].src}
                  alt={product.images[0].alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  fallbackGradient="from-rose-pale to-beige-ivoire"
                />
              </div>
              <p className="font-raleway text-xs font-medium text-anthracite group-hover:text-bordeaux transition-colors">
                {product.name}
              </p>
              <p className="font-raleway text-xs text-bordeaux">{formatPrice(product.price)}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Historique commandes */}
      <div className="border-t border-gray-100 pt-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-playfair text-xl text-anthracite flex items-center gap-2">
            <ShoppingBag size={18} strokeWidth={1.5} className="text-bordeaux" />
            Mes commandes
          </h2>
        </div>
        <div className="space-y-3">
          {MOCK_ORDERS.map((order) => (
            <div key={order.ref} className="flex items-center justify-between py-4 border-b border-gray-50 gap-4">
              <div className="flex-1 min-w-0">
                <p className="font-raleway text-xs font-semibold text-anthracite">{order.ref}</p>
                <p className="font-lato text-sm text-anthracite/70 truncate">{order.produit}</p>
                <p className="font-lato text-xs text-anthracite/40">{order.date}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="font-raleway text-sm font-semibold text-bordeaux">{formatPrice(order.montant)}</p>
                <span className="inline-block font-raleway text-[10px] uppercase tracking-widest text-green-700 bg-green-50 px-2 py-0.5 mt-1">
                  {order.statut}
                </span>
              </div>
              <ChevronRight size={14} className="text-anthracite/20 shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function MonComptePage() {
  const [view, setView] = useState<View>('login')

  return (
    <div className="pt-32 pb-20">
      <div className="container-max">
        {view === 'login' && (
          <LoginForm
            onLogin={() => setView('dashboard')}
            onSwitch={() => setView('register')}
          />
        )}
        {view === 'register' && (
          <RegisterForm
            onLogin={() => setView('dashboard')}
            onSwitch={() => setView('login')}
          />
        )}
        {view === 'dashboard' && (
          <Dashboard onLogout={() => setView('login')} />
        )}
      </div>
    </div>
  )
}
