import type { Metadata } from 'next'
import Link from 'next/link'
import SectionTitle from '@/components/ui/SectionTitle'
import FaqAccordion from '@/components/ui/FaqAccordion'

export const metadata: Metadata = {
  title: 'FAQ — Questions fréquentes',
  description: 'Toutes les réponses à vos questions sur les tailles lingerie, les retours et échanges, et l\'entretien de votre lingerie.',
}

const FAQ_TAILLES = [
  {
    question: 'Comment prendre mes mesures pour un soutien-gorge ?',
    answer: 'Vous avez besoin de deux mesures : le tour sous-poitrine (mesurez juste sous les seins, en expirant normalement) et le tour de poitrine (mesurez en passant par la pointe des seins). La différence entre les deux donne le bonnet. Consultez notre calculateur dans le guide des tailles pour obtenir votre taille précise.',
  },
  {
    question: 'Que faire si je suis entre deux tailles ?',
    answer: 'Prenez toujours la taille supérieure. Pour les soutiens-gorge, il est plus facile d\'ajuster avec les agrafes (serrez la suivante) que de porter quelque chose de trop serré. Pour les culottes et shorties, une taille au-dessus offre plus de confort sans comprimer.',
  },
  {
    question: 'Comment savoir si mon bonnet est bon ?',
    answer: 'Le test le plus simple : retirez les bretelles. Si le soutien-gorge reste en place et maintient votre poitrine, la taille est correcte. Les armatures doivent reposer à plat sur la cage thoracique, pas sur la poitrine. La bande arrière doit être horizontale. Si elle remonte, le tour est trop grand.',
  },
  {
    question: 'Mes tailles varient selon les marques, c\'est normal ?',
    answer: 'Tout à fait. Les grilles de tailles ne sont pas standardisées. Une 85C dans une marque peut équivaloir à une 80D dans une autre. C\'est pourquoi nous recommandons de toujours vous mesurer en centimètres et d\'utiliser notre calculateur plutôt que de raisonner en taille étiquette.',
  },
  {
    question: 'Proposez-vous des conseils personnalisés pour les poitrines difficiles (bonnet F, G, H) ?',
    answer: 'Absolument. Notre équipe est formée spécifiquement pour les grandes poitrines. Contactez-nous via WhatsApp ou email avec vos mesures et nous vous guidons vers les modèles adaptés à votre morphologie. Nous avons des modèles jusqu\'au bonnet H.',
  },
  {
    question: 'Le quiz morphologie est-il vraiment précis ?',
    answer: 'Notre quiz vous donne une orientation basée sur votre morphologie, vos occasions et vos préférences. Il ne remplace pas une mesure précise, mais il est très utile pour découvrir des styles que vous n\'auriez peut-être pas essayés. En cas de doute, notre équipe affine les recommandations en direct.',
  },
]

const FAQ_RETOURS = [
  {
    question: 'Quel est le délai de retour ?',
    answer: 'Vous disposez de 30 jours à compter de la réception pour retourner un article non porté, non lavé, avec ses étiquettes. Nous allons au-delà du délai légal de 14 jours pour vous laisser le temps de vous décider sereinement.',
  },
  {
    question: 'Les retours sont-ils gratuits ?',
    answer: 'Oui, nous fournissons une étiquette de retour prépayée pour toute la France métropolitaine. Hors France, contactez-nous pour les modalités spécifiques à votre pays.',
  },
  {
    question: 'Puis-je retourner une culotte ou un string ?',
    answer: 'Conformément à la réglementation française, les articles d\'hygiène intime (culottes, strings, shorties) ne peuvent être retournés s\'ils ont été déballés — sauf en cas de défaut de fabrication. Si vous constatez un défaut à la réception, envoyez-nous des photos sous 48h et nous trouvons une solution immédiatement.',
  },
  {
    question: 'Dans quel délai suis-je remboursée ?',
    answer: 'Le remboursement est effectué dans les 14 jours suivant la réception du retour dans notre entrepôt, sur le moyen de paiement original. Vous recevrez un email de confirmation à chaque étape.',
  },
  {
    question: 'Puis-je échanger contre une autre taille ?',
    answer: 'Oui. Contactez-nous avant de retourner l\'article pour vérifier la disponibilité de la taille souhaitée. L\'échange est géré prioritairement et les frais de renvoi sont pris en charge.',
  },
]

const FAQ_ENTRETIEN = [
  {
    question: 'Comment laver ma lingerie pour qu\'elle dure longtemps ?',
    answer: 'La règle d\'or : lavage à la main à 30°C avec un produit délicat (lingerie ou laine), rincé abondamment. Si vous utilisez la machine, utilisez un sac à linge fermé, cycle délicat 30°C, vitesse d\'essorage réduite. Évitez le sèche-linge pour tout article avec armature ou dentelle fine.',
  },
  {
    question: 'Peut-on mettre un soutien-gorge à armatures au sèche-linge ?',
    answer: 'Non. La chaleur du sèche-linge déforme les armatures, rétrécit les élastiques et détériore la mousse des bonnets. Séchez à l\'air libre à plat ou sur un cintre, jamais en plein soleil (décolore les matières).',
  },
  {
    question: 'Comment entretenir la dentelle pour qu\'elle ne s\'abîme pas ?',
    answer: 'La dentelle est fragile : lavage main exclusivement, eau tiède, pas d\'essorage (pressez doucement dans une serviette), séchage à plat. N\'utilisez jamais d\'adoucissant — il fragilise les fibres. Pour les taches délicates, du savon de Marseille pur est préférable à un produit chimique.',
  },
  {
    question: 'Comment entretenir la soie naturelle ?',
    answer: 'Lavage main à 25-30°C avec un produit spécial soie (pH neutre). Ne frottez pas, plongez délicatement. Rincez à l\'eau froide. Séchez à plat à l\'ombre. Si repassage nécessaire, utilisez la position "soie" (110°C max) sur l\'envers avec un linge humide. Ne jamais repasser directement.',
  },
  {
    question: 'Le coton bio GOTS a-t-il des précautions particulières ?',
    answer: 'Le coton bio se lave facilement à 30-40°C en machine. Il peut légèrement rétrécir au premier lavage — c\'est normal. Pas de javel, pas de séchage à haute température. Les teintures naturelles peuvent légèrement déteindre les premiers lavages : lavez seul ou avec des teintes similaires.',
  },
  {
    question: 'Combien de temps dure un soutien-gorge de qualité ?',
    answer: 'Un soutien-gorge de qualité bien entretenu dure entre 2 et 4 ans selon la fréquence de port. Les signes qu\'il est temps de le remplacer : la bande arrière est détendue même sur la première agrafe, les bretelles glissent constamment, les bonnets sont déformés ou froissés.',
  },
]

export default function FaqPage() {
  return (
    <>
      <div className="pt-32 pb-12 bg-beige-ivoire/60 border-b border-gray-100">
        <div className="container-max">
          <SectionTitle
            preTitle="Aide & Conseils"
            title="Questions fréquentes"
            subtitle="Les réponses à toutes vos questions — tailles, retours, entretien. Si vous ne trouvez pas votre réponse ici, contactez-nous."
          />
        </div>
      </div>

      <div className="container-max py-16 max-w-3xl">
        <div className="space-y-16">
          {/* Section Tailles */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-10 bg-bordeaux/10 flex items-center justify-center">
                <span className="font-raleway text-xs font-semibold text-bordeaux">T</span>
              </div>
              <h2 className="font-playfair text-2xl text-anthracite">Tailles & Morphologie</h2>
            </div>
            <FaqAccordion items={FAQ_TAILLES} />
            <p className="mt-5 text-right">
              <Link href="/guide-des-tailles" className="font-raleway text-xs uppercase tracking-widest text-bordeaux hover:text-bordeaux-dark transition-colors underline underline-offset-4">
                Consulter le guide des tailles complet →
              </Link>
            </p>
          </div>

          {/* Section Retours */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-10 bg-bordeaux/10 flex items-center justify-center">
                <span className="font-raleway text-xs font-semibold text-bordeaux">R</span>
              </div>
              <h2 className="font-playfair text-2xl text-anthracite">Retours & Échanges</h2>
            </div>
            <FaqAccordion items={FAQ_RETOURS} />
            <p className="mt-5 text-right">
              <Link href="/livraison" className="font-raleway text-xs uppercase tracking-widest text-bordeaux hover:text-bordeaux-dark transition-colors underline underline-offset-4">
                Voir notre politique de livraison complète →
              </Link>
            </p>
          </div>

          {/* Section Entretien */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-10 bg-bordeaux/10 flex items-center justify-center">
                <span className="font-raleway text-xs font-semibold text-bordeaux">E</span>
              </div>
              <h2 className="font-playfair text-2xl text-anthracite">Entretien & Matières</h2>
            </div>
            <FaqAccordion items={FAQ_ENTRETIEN} />
          </div>

          {/* CTA contact */}
          <div className="bg-rose-pale/30 border border-rose-poudre/20 p-8 text-center">
            <h3 className="font-playfair text-xl text-anthracite mb-3">Votre question n&apos;est pas listée ?</h3>
            <p className="font-lato text-sm text-anthracite/60 mb-5">
              Notre équipe répond sous 24h ouvrées par email, ou immédiatement via WhatsApp du lundi au samedi.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact" className="px-8 py-3 bg-bordeaux text-white font-raleway text-sm font-semibold uppercase tracking-widest hover:bg-bordeaux-dark transition-colors">
                Nous contacter
              </Link>
              <a
                href={`https://wa.me/33123456789?text=${encodeURIComponent('Bonjour, j\'ai une question')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 bg-[#25D366] text-white font-raleway text-sm font-semibold uppercase tracking-widest hover:bg-[#20B859] transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
