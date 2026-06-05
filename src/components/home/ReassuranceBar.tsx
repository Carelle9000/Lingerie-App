import { Lock, Maximize2, Award, RefreshCw } from 'lucide-react'

const ITEMS = [
  {
    icon: Lock,
    title: 'Livraison discrète',
    desc: 'Colis neutre, aucune mention lingerie',
  },
  {
    icon: Maximize2,
    title: 'Tailles inclusives',
    desc: 'XS à 5XL+, bonnet A à H',
  },
  {
    icon: Award,
    title: 'Qualité premium',
    desc: 'Matières sélectionnées, certifiées',
  },
  {
    icon: RefreshCw,
    title: 'Échanges faciles',
    desc: 'Retour gratuit sous 30 jours',
  },
]

export default function ReassuranceBar() {
  return (
    <div className="bg-beige-ivoire border-y border-or-doux/20">
      <div className="container-max py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4">
          {ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="flex flex-col md:flex-row items-center md:items-start gap-3 text-center md:text-left"
              >
                <div className="shrink-0 w-10 h-10 bg-bordeaux/10 flex items-center justify-center">
                  <Icon size={18} className="text-bordeaux" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="font-raleway text-xs font-semibold uppercase tracking-widest text-anthracite">
                    {item.title}
                  </p>
                  <p className="font-lato text-xs text-anthracite/60 mt-0.5">{item.desc}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
