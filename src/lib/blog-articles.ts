// Contenu complet des articles de blog
// À remplacer par les vrais contenus rédigés par l'équipe de la boutique

export interface ArticleSection {
  type: 'paragraph' | 'heading' | 'list' | 'tip' | 'cta'
  content: string
  items?: string[]
  href?: string
}

export const ARTICLE_CONTENT: Record<string, { intro: string; sections: ArticleSection[] }> = {
  'choisir-soutien-gorge-morphologie': {
    intro: 'Chaque femme est unique, et son soutien-gorge idéal l\'est tout autant. Pourtant, plus de 80% des femmes portent une taille inadaptée — souvent trop grand dans le tour de cage et trop petit dans le bonnet. Ce guide change ça.',
    sections: [
      {
        type: 'heading',
        content: 'Commencer par les bonnes mesures',
      },
      {
        type: 'paragraph',
        content: 'Avant tout choix de style, mesurez-vous correctement avec un mètre ruban souple. Vous avez besoin de deux mesures : le tour sous-poitrine (juste sous les seins, en expirant) et le tour de poitrine (en passant par la pointe des seins). La différence entre ces deux mesures détermine votre bonnet.',
      },
      {
        type: 'list',
        content: 'Correspondance différence → bonnet :',
        items: [
          '10-12 cm → bonnet AA/A',
          '12-14 cm → bonnet B',
          '14-16 cm → bonnet C',
          '16-18 cm → bonnet D',
          '18-20 cm → bonnet E/DD',
          '20-22 cm → bonnet F',
          '22-24 cm → bonnet G',
          '24-26 cm → bonnet H',
        ],
      },
      {
        type: 'heading',
        content: 'Quelle coupe selon votre morphologie ?',
      },
      {
        type: 'paragraph',
        content: 'La coupe ne dépend pas que de la taille : la forme, l\'écartement et la position de votre poitrine influencent aussi le confort et le rendu.',
      },
      {
        type: 'list',
        content: 'Nos recommandations par profil :',
        items: [
          'Petite poitrine (bonnet A-B) : triangle, bralette, push-up avec armatures légères. Privilégier les modèles à bonnets cousus.',
          'Poitrine moyenne (C-D) : vaste choix — balconnet, demi-bonnets, push-up. La plupart des coupes fonctionnent.',
          'Forte poitrine (E-H) : minimiseur, plunge avec soutien renforcé, bretelles larges rembourrées. Éviter les triangles et bralettes sans armature.',
          'Poitrine tombante : bonnets profonds avec soutien de base, bretelles non extensibles, armatures rigides.',
          'Poitrine écartée : plunge avec pont centré, full cup, balconnet avec entoilage.',
          'Poitrine rapprochée : balconnet latéral, demi-bonnet, éviter les modèles plunge.',
          'Post-partum / Allaitement : brassière à ouverture frontale, matières stretch avec soutien adapté, sans armatures les premières semaines.',
        ],
      },
      {
        type: 'heading',
        content: 'Les 5 erreurs les plus fréquentes',
      },
      {
        type: 'list',
        content: '',
        items: [
          'Utiliser l\'agrafe la plus serrée dès l\'achat : le soutien-gorge neuf doit se fermer sur l\'agrafe la plus lâche. Au fur et à mesure du port, on resserre.',
          'Trop serrer les bretelles : 80% du maintien vient du tour de cage, pas des bretelles. Si les bretelles font tout le travail, la taille est trop grande.',
          'Privilégier la taille "ronde" : personne n\'a un tour de cage qui tombe sur 85 ou 90 exactement. Essayez le demi-bonnet en dessous et au-dessus.',
          'Acheter sans essayer ou sans connaître sa taille réelle : évoluez vers un magasin ou utilisez notre calculateur en ligne.',
          'Garder la même taille pendant des années : le corps change avec le poids, les grossesses, les variations hormonales. Remesurer tous les 12-18 mois.',
        ],
      },
      {
        type: 'tip',
        content: 'Le test du buste : enlevez les bretelles. Si le soutien-gorge reste en place et maintient votre poitrine, la taille est bonne. S\'il descend, le tour de cage est trop grand.',
      },
      {
        type: 'cta',
        content: 'Vous avez votre taille ? Notre quiz morphologie vous guide vers les modèles les plus adaptés.',
        href: '/quiz-morphologie',
      },
    ],
  },

  'guide-bonnets-a-h': {
    intro: 'Le système de tailles lingerie est souvent source de confusion : 85C en France, 34C en Allemagne, 30E en Angleterre… Ce guide vous donne toutes les clés pour comprendre, convertir et trouver votre taille idéale.',
    sections: [
      {
        type: 'heading',
        content: 'Comment fonctionne la taille lingerie ?',
      },
      {
        type: 'paragraph',
        content: 'Une taille soutien-gorge se compose de deux éléments : le tour de cage thoracique (un chiffre, ex: 85) et le bonnet (une lettre, ex: C). Le chiffre correspond à votre tour sous-poitrine arrondi, la lettre à la différence entre tour de poitrine et tour sous-poitrine.',
      },
      {
        type: 'heading',
        content: 'Comprendre les bonnets de A à H',
      },
      {
        type: 'paragraph',
        content: 'Les bonnets ne décrivent pas un volume absolu, mais une différence. Un 85D et un 90C n\'ont pas le même volume de bonnet — 85D est plus volumineux. C\'est ce que l\'on appelle les "sœurs de taille" ou "tailles sœurs".',
      },
      {
        type: 'list',
        content: 'Les tailles sœurs : même volume, tour de cage différent',
        items: [
          '80E = 85D = 90C = 95B — même volume de bonnet, tour de cage plus large à chaque étape',
          'Si 85D est trop serré dans le tour : essayez 90C',
          'Si 85D est trop lâche dans le tour : essayez 80E',
        ],
      },
      {
        type: 'heading',
        content: 'Tableau de correspondances internationales',
      },
      {
        type: 'list',
        content: 'Correspondances taille tour de cage FR → international :',
        items: [
          'FR 75 = EU 75 = UK 32 = US 32',
          'FR 80 = EU 80 = UK 34 = US 34',
          'FR 85 = EU 85 = UK 36 = US 36',
          'FR 90 = EU 90 = UK 38 = US 38',
          'FR 95 = EU 95 = UK 40 = US 40',
          'FR 100 = EU 100 = UK 42 = US 42',
          'Pour les bonnets : FR/EU A-H = UK A-H (même lettres, sauf DD = E en FR)',
        ],
      },
      {
        type: 'heading',
        content: 'Pourquoi ma taille varie selon les marques ?',
      },
      {
        type: 'paragraph',
        content: 'Les grilles de tailles ne sont pas standardisées. Une marque peut couper ses modèles plus généreux ou plus ajustés. Notre conseil : mesurez-vous en centimètres et utilisez le calculateur, puis essayez toujours la taille au-dessus et en dessous pour chaque nouveau modèle.',
      },
      {
        type: 'tip',
        content: 'Astuce bonnets F-H : ces tailles sont souvent mal référencées "grande taille de bonnet" alors qu\'elles sont statistiquement très fréquentes. La taille moyenne en France est autour du bonnet D-E. Les bonnets F, G, H sont plus courants qu\'on ne le croit.',
      },
      {
        type: 'cta',
        content: 'Calculez votre taille en 30 secondes avec notre calculateur intégré au guide des tailles.',
        href: '/guide-des-tailles',
      },
    ],
  },

  'lingerie-eco-responsable': {
    intro: 'Le secteur textile est l\'un des plus polluants au monde. La lingerie n\'échappe pas à ce constat : matières synthétiques, teintures chimiques, conditions sociales opaques. Mais des alternatives existent, et elles sont de plus en plus accessibles.',
    sections: [
      {
        type: 'heading',
        content: 'Les certifications qui comptent vraiment',
      },
      {
        type: 'paragraph',
        content: 'Face à la multiplication des labels "éco-friendly", "green" ou "naturel" (souvent du greenwashing), voici les certifications qui ont une valeur réelle, vérifiable par un organisme tiers indépendant.',
      },
      {
        type: 'list',
        content: 'Les labels de référence :',
        items: [
          'GOTS (Global Organic Textile Standard) : le gold standard du coton bio. Couvre toute la chaîne de production, des champs à l\'emballage. Interdit les produits chimiques nocifs et vérifie les conditions sociales.',
          'OEKO-TEX Standard 100 : garantit l\'absence de substances nocives dans le produit fini. Protège votre peau, pas forcément l\'environnement de production.',
          'FSC (Forest Stewardship Council) pour la viscose/bambou : certifie que la matière première vient de forêts gérées durablement.',
          'Ecocert COSMOS : pour les teintures et finitions organiques.',
          'Fair Wear Foundation : focus sur les conditions de travail, les salaires équitables et l\'absence de travail forcé.',
        ],
      },
      {
        type: 'heading',
        content: 'Nos matières éco-responsables et leurs atouts',
      },
      {
        type: 'list',
        content: '',
        items: [
          'Coton biologique (GOTS) : respirant, doux, hypoallergénique. Idéal pour les peaux sensibles. 91% moins de pesticides que le coton conventionnel.',
          'Bambou / viscose FSC : naturellement antibactérien, thermorégulant, biodégradable. Doux comme la soie.',
          'Polyester recyclé (rPET) : issu de bouteilles plastiques recyclées. Réduit les déchets fossiles tout en restant performant pour le sport.',
          'Tencel (Lyocell) : matière en circuit fermé (le solvant est recyclé à 99%). Très douce, respirante.',
          'Laine mérinos bio : pour les articles de nuit et loungewear. Thermorégulante naturellement.',
        ],
      },
      {
        type: 'heading',
        content: 'Nos engagements concrets',
      },
      {
        type: 'list',
        content: '',
        items: [
          'Emballages : 100% recyclés et recyclables, encres végétales, zéro plastique inutile.',
          'Livraison : compensation carbone sur toutes les livraisons, partenariat avec des transporteurs certifiés.',
          'Sélection fournisseurs : audit social annuel, salaires supérieurs au SMIC local, aucun fournisseur listé en zone de conflit.',
          'Circuit court : priorité aux fabricants européens, délais réduits = moins d\'émissions de transport.',
          'Durabilité : on sélectionne des pièces faites pour durer 3-5 ans, pas des articles fast-fashion qui rendent l\'âme en 3 lavages.',
        ],
      },
      {
        type: 'tip',
        content: 'Un soutien-gorge de qualité bien entretenu dure 2 à 4 ans. Un soutien-gorge "pas cher" changé 3 fois par an coûte plus cher et génère 3 fois plus de déchets. L\'éco-responsabilité commence par la durabilité.',
      },
      {
        type: 'cta',
        content: 'Découvrir notre collection éco-responsable certifiée',
        href: '/collections/eco',
      },
    ],
  },

  'lingerie-grandes-tailles': {
    intro: 'Trouver de la lingerie belle, confortable et disponible en grande taille reste encore trop souvent un parcours du combattant. Nous le savons : c\'est l\'une des raisons pour lesquelles cette boutique a été créée. Voici notre guide complet.',
    sections: [
      {
        type: 'heading',
        content: 'Comprendre les tailles : du 44 au 56 et plus',
      },
      {
        type: 'paragraph',
        content: 'En lingerie grandes tailles, deux systèmes coexistent : les tailles prêt-à-porter (40, 42, 44… en bas, culottes, nuisettes) et les tailles soutien-gorge (tour de cage + bonnet). Pour les soutiens-gorge, "grande taille" commence généralement à partir du tour 95 ou du bonnet E, selon les marques.',
      },
      {
        type: 'list',
        content: 'Ce que nous proposons :',
        items: [
          'Bas / Culottes : du XS au 5XL+, soit du 34 au 58 FR',
          'Soutiens-gorge : tours de cage 75 à 120, bonnets A à H',
          'Nuisettes et ensembles : S au 5XL, coupes adaptées aux morphologies généreuses',
          'Prix identiques quelle que soit la taille — zéro supplément grande taille',
        ],
      },
      {
        type: 'heading',
        content: 'Les coupes qui subliment les morphologies généreuses',
      },
      {
        type: 'paragraph',
        content: 'Toutes les coupes ne sont pas égales face aux poitrines et hanches généreuses. Voici ce qui fonctionne vraiment.',
      },
      {
        type: 'list',
        content: 'Pour les soutiens-gorge :',
        items: [
          'Full cup / Bonnet plein : maintien maximal, toute la poitrine est maintenue. Notre recommandation pour les bonnets E et plus.',
          'Balconnet renforcé : élégant et soutenant si les armatures remontent bien sur les côtés.',
          'Minimiseur : optique de réduction visuelle grâce à un effet de redistribution horizontale.',
          'Brassière sans armatures avec soutien renforcé : parfaite pour le quotidien et le sommeil.',
          'À éviter en forte poitrine : les triangles, balconnets superficiels sans entoilage, les bralettes légères.',
        ],
      },
      {
        type: 'list',
        content: 'Pour les culottes et bas :',
        items: [
          'Shorty taille haute : gainant naturellement les hanches, confortable, élégant.',
          'Culotte gainante douce : contient les formes sans comprimer, effet lissant immédiat.',
          'Éviter les élastiques trop serrés qui "coupent" — préférer les modèles avec bande large et plate.',
        ],
      },
      {
        type: 'heading',
        content: 'Les questions que vous posez le plus',
      },
      {
        type: 'list',
        content: '',
        items: [
          '"J\'ai un bonnet F, est-ce que vous avez des modèles jolis et pas juste fonctionnels ?" Oui. Nous avons spécifiquement écarté les marques dont les grandes tailles sont clairement considérées comme secondaires.',
          '"Les prix sont-ils les mêmes ?" Absolument. Pas un centime de plus pour une taille 56 vs une taille 38.',
          '"Comment savoir si la taille va me convenir sans essayer ?" Notre équipe est disponible sur WhatsApp pour vous guider par rapport à votre morphologie précise.',
          '"Est-ce que vous pouvez commander une taille que vous n\'avez pas en stock ?" Oui, sur demande pour certains articles. Contactez-nous.',
        ],
      },
      {
        type: 'tip',
        content: 'Notre conseil numéro un : oubliez la taille étiquette. Mesurez-vous, et fiez-vous aux mesures. Une cliente qui se dit "taille 42" peut très bien porter un soutien-gorge 90F — la taille universelle n\'existe pas.',
      },
      {
        type: 'cta',
        content: 'Voir notre collection Grandes Tailles — du 44 au 56+ en bonnets A à H',
        href: '/collections/grandes-tailles',
      },
    ],
  },
}
