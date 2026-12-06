// Contenu français (langue principale). Voir content/types.ts pour la syntaxe :
// {phone}, {rbq}, etc. viennent de content/facts.json ; [texte](@route) crée un lien interne.
import type { LocaleContent } from "./types.ts";

const fr: LocaleContent = {
  common: {
    skip: "Aller au contenu",
    nav: [
      { id: "services", label: "Services" },
      { id: "residential", label: "Résidentiel" },
      { id: "commercial", label: "Commercial" },
      { id: "design", label: "Concevoir" },
      { id: "company", label: "Entreprise" },
      { id: "faq", label: "FAQ" },
    ],
    langSwitch: { label: "English", aria: "View this page in English" },
    menu: "Menu",
    close: "Fermer",
    callLabel: "Appeler le",
    ctaQuote: "Obtenir une soumission",
    mobileCall: "Appeler",
    mobileQuote: "Soumission",
    breadcrumbHome: "Accueil",
    footer: {
      tagline: "Systèmes d’alarme, caméras, surveillance et contrôle d’accès pour les maisons et les commerces.",
      servicesTitle: "Services",
      companyTitle: "À propos",
      contactTitle: "Nous joindre",
      links: ["company", "residential", "commercial", "design", "faq", "contact", "privacy", "terms"],
      licence: "Licence RBQ {rbq}",
      hoursLabel: "Disponible",
      areaLabel: "Territoire",
      rights: "{legal}. Tous droits réservés.",
      social: "Réseaux sociaux",
    },
    todo: "À confirmer",
    related: "Services liés",
    faqTitle: "Questions fréquentes",
    quoteTitle: "Demander une soumission",
    quoteLead: "Décrivez votre projet. Nous vous répondons pour planifier l’évaluation gratuite.",
    serviceLabels: { residential: "Résidentiel", commercial: "Commercial seulement", both: "Résidentiel et commercial" },
    form: {
      service: "Service",
      servicePlaceholder: "Choisissez un service",
      serviceOther: "Je ne sais pas encore",
      propertyType: "Type de propriété",
      propertyTypes: { house: "Maison", condo: "Condo ou appartement", business: "Commerce" },
      needs: "Ce qui vous préoccupe",
      needsOptions: {
        intrusion: "Intrusion",
        fire_co: "Feu et monoxyde de carbone",
        water: "Dégâts d’eau",
        cameras: "Caméras",
        smarthome: "Maison intelligente",
        access: "Contrôle d’accès",
        fire_ulc: "Panneau incendie ULC",
      },
      brand: "Marque de votre panneau actuel",
      brandNone: "Je n’ai pas de système",
      brandUnknown: "Je ne sais pas",
      postal: "Code postal",
      postalHint: "Par exemple H4X 1A5",
      name: "Nom",
      phone: "Téléphone",
      email: "Courriel",
      contactHint: "Indiquez un téléphone, un courriel ou les deux.",
      message: "Votre projet",
      messageHint: "Nombre d’étages, entrées, équipement existant, ce qui compte pour vous.",
      consent: "J’accepte qu’Alarmes Pro Intec utilise ces renseignements pour répondre à ma demande et préparer une soumission. Ils sont conservés {retention}, puis supprimés. Voir la [politique de confidentialité](@privacy).",
      optional: "facultatif",
      submit: "Envoyer ma demande",
      sending: "Envoi en cours",
      successTitle: "Demande envoyée",
      successText: "Merci. Nous vous joindrons pour planifier l’évaluation gratuite. Pour une question urgente, appelez le {phoneLink}.",
      errorTitle: "La demande n’a pas été envoyée",
      errorText: "Un problème technique a bloqué l’envoi. Vos réponses sont conservées dans le formulaire : réessayez, appelez le {phoneLink} ou écrivez à {emailLink}.",
      errors: {
        required: "Ce champ est obligatoire.",
        email: "Entrez un courriel valide, par exemple nom@exemple.ca.",
        phone: "Entrez un numéro à 10 chiffres, par exemple 514 519-0826.",
        postal: "Entrez un code postal canadien, par exemple H4X 1A5.",
        contact: "Indiquez au moins un téléphone ou un courriel.",
        consent: "Cochez cette case pour que nous puissions traiter votre demande.",
        captcha: "La vérification anti-pourriel n’a pas abouti. Réessayez dans quelques secondes.",
      },
      captchaLabel: "Vérification anti-pourriel",
    },
    noscriptForm: "Le formulaire a besoin de JavaScript. Appelez-nous au {phoneLink} ou écrivez à {emailLink} : précisez le service, votre code postal et la meilleure façon de vous joindre.",
  },

  home: {
    meta: {
      title: "Système d’alarme à Montréal | Alarmes Pro Intec",
      description: "Installation et mise à niveau de systèmes d’alarme, caméras, surveillance 24/7 et contrôle d’accès dans le Grand Montréal. Garantie 2 ans. 514 519-0826",
    },
    hero: {
      h1: "Votre maison dort. Votre système, non.",
      lead: "Alarmes Pro Intec installe des systèmes d’alarme, de caméras et de contrôle d’accès pour les maisons et les commerces du Grand Montréal et des régions avoisinantes.",
      primary: "Obtenir une soumission",
      secondary: "J’ai déjà un système",
      phoneLabel: "Ou appelez-nous, 7 j/7, 24 h/24 :",
    },
    watch: {
      h2: "Ce qui veille",
      lead: "Chaque détecteur a sa place. Voici où nous les installons habituellement.",
      items: [
        { name: "Mouvement", where: "Dans les pièces de passage : corridor, salon, haut de l’escalier." },
        { name: "Bris de vitre", where: "Près des grandes fenêtres et des portes-patio." },
        { name: "Contacts de porte", where: "Sur chaque porte extérieure, y compris celle du balcon." },
        { name: "Fumée", where: "À chaque étage, près des chambres." },
        { name: "Monoxyde de carbone", where: "Près des chambres et des appareils à combustion." },
        { name: "Gaz", where: "Près de la cuisinière ou de l’entrée de gaz." },
        { name: "Dégât d’eau", where: "Sous l’évier, près du chauffe-eau et de la laveuse." },
        { name: "Température", where: "Au sous-sol ou dans une pièce peu chauffée, pour prévenir le gel." },
      ],
      wireless: "Tout peut être installé sans fil, sans ouvrir les murs.",
    },
    signal: {
      h2: "Le signal",
      lead: "Quand un détecteur se déclenche, l’alarme suit ce chemin.",
      path: [
        { name: "Votre maison", text: "Le panneau reçoit l’alarme du détecteur." },
        { name: "Le réseau cellulaire", text: "Le communicateur envoie le signal par LTE, ou par internet." },
        { name: "La centrale de surveillance partenaire", text: "Elle reçoit le signal 24 h/24 et communique avec vous et, au besoin, avec les services d’urgence." },
        { name: "Votre téléphone", text: "L’application Alarm.com vous envoie aussi une notification." },
      ],
      outage: {
        h2: "Et pendant une panne de courant ?",
        text: [
          "La pile de secours garde le panneau en marche.",
          "Votre routeur internet s’éteint, mais le communicateur cellulaire continue d’envoyer les signaux.",
        ],
        toggleOff: "Simuler une panne de courant",
        toggleOn: "Rétablir le courant",
        statusOn: "Courant normal : le panneau est alimenté et le signal passe par internet et par le cellulaire.",
        statusOff: "Panne de courant : les lumières sont éteintes, la pile de secours alimente le panneau et le signal continue de passer par le cellulaire.",
        battery: "Pile de secours",
      },
    },
    keep: {
      h2: "Gardez votre panneau",
      lead: "Votre système actuel peut fonctionner avec l’application Alarm.com. Nous y ajoutons un communicateur cellulaire, sans remplacer le panneau.",
      legend: "Quelle est la marque de votre panneau ?",
      cta: "Demander une soumission pour ce panneau",
      points: [
        "Compatible avec DSC, Honeywell, Paradox, Interlogix, DMP et NAPCO.",
        "Certificat de surveillance pour votre assureur.",
        "Pour les maisons et les commerces.",
      ],
      more: "[Tout sur la mise à niveau](@upgrade)",
      ctaBrand: "Demander une soumission pour un panneau %s",
      status: "Panneau %s : le communicateur s’ajoute au panneau existant et le système apparaît dans l’application.",
      statusUnknown: "Aucun problème : nous vérifions la marque lors de l’évaluation gratuite.",
      appConnected: "Panneau %s relié",
    },
    cameras: {
      h2: "Caméras",
      lead: "Le bon objectif compte plus que le nombre de caméras.",
      dl: [
        ["Résolution", "4, 5 ou 8 MP"],
        ["Objectif", "30° à 105° (standard) ou 180° (grand angle)"],
        ["Vision de nuit", "Noir et blanc ou couleur"],
        ["Montage", "Fixe ou ajustable"],
        ["Connexion", "Filaire ou Wi-Fi (une caméra Wi-Fi doit tout de même être alimentée)"],
        ["Avec l’alarme", "Peut déclencher des automatisations"],
      ],
      more: "[Caméras de surveillance](@cameras)",
      lensLabel: "Angle de l’objectif",
      lensStops: [
        { deg: 30, text: "Étroit : voit loin et en détail, comme une allée ou une porte au fond de la cour.", valuetext: "30 degrés, étroit" },
        { deg: 105, text: "Standard large : couvre une entrée ou une cour entière.", valuetext: "105 degrés, standard large" },
        { deg: 180, text: "Grand angle : couvre tout un côté du bâtiment avec une seule caméra.", valuetext: "180 degrés, grand angle" },
      ],
      nightLegend: "Vision de nuit",
      nightBW: "Noir et blanc",
      nightColour: "Couleur",
      nightText: {
        bw: "Vision de nuit noir et blanc : l’image de nuit est en niveaux de gris.",
        colour: "Vision de nuit couleur : l’image garde ses couleurs la nuit.",
      },
      fovLabel: "Champ de vision %s°",
    },
    smart: {
      h2: "Maison intelligente",
      lead: "Votre alarme et vos appareils, dans la même application.",
      items: [
        { name: "Panneau tactile", text: "Arme et désarme le système et affiche l’état de chaque zone." },
        { name: "Thermostat", text: "Se règle à distance depuis l’application." },
        { name: "Éclairage", text: "S’allume ou s’éteint à distance ou selon un horaire." },
        { name: "Porte de garage", text: "Vous voyez si elle est ouverte et vous la fermez à distance." },
        { name: "Sonnette vidéo", text: "Vous voyez qui sonne, même quand vous êtes absent." },
        { name: "Détecteur d’inondation", text: "Vous avertit d’une fuite et peut commander la valve d’eau." },
      ],
      more: "[Maison intelligente](@smarthome)",
    },
    business: {
      h2: "Pour les commerces",
      lead: "Un commerce au rez-de-chaussée, des bureaux à l’étage : chaque porte a ses règles.",
      items: [
        { name: "Contrôle d’accès Kantech", text: "Cartes, lecteurs biométriques et claviers aux portes, avec le registre de chaque entrée." },
        { name: "Panneau incendie", text: "Homologué ULC, relié par cellulaire et par internet, conforme au code." },
        { name: "Alarme, caméras et surveillance", text: "Les mêmes systèmes qu’à la maison, adaptés à un lieu de travail." },
      ],
      more: "[Solutions pour les commerces](@commercial)",
    },
    process: { h2: "Comment ça se passe", lead: "Six étapes, de la première visite au soutien continu." },
    proof: {
      h2: "Les garanties",
      lead: "Ce sur quoi vous pouvez compter, par écrit.",
      dl: [
        ["Garantie", "2 ans, pièces et main-d’œuvre, sur toutes les installations et tous les produits. Une garantie unique sur le marché."],
        ["En affaires depuis", "{founded}"],
        ["Expérience de l’équipe", "Plus de {experience} ans dans le métier"],
        ["Clients", "Plus de {resClients} clients résidentiels et {comClients} clients commerciaux"],
        ["Licence RBQ", "{rbq}"],
        ["Disponibilité", "7 j/7, 24 h/24"],
      ],
      reviewsTitle: "Avis Google",
      reviewsText: "Avis copiés tels quels depuis notre fiche Google le 5 décembre 2026.",
      reviewsLink: "Lire tous les avis sur Google",
    },
    quote: { h2: "Demander une soumission", lead: "Décrivez votre projet. Nous vous répondons pour planifier l’évaluation gratuite." },
    stageAlt: "Maquette d’un triplex montréalais à l’heure bleue",
    stage: {
      panel: "Panneau existant",
      communicator: "Communicateur cellulaire",
      camera: "Caméra tubulaire",
      fov: "Champ de vision 105°",
      appTitle: "Ma maison",
      armed: "Système armé",
      disarmed: "Système désarmé",
    },
  },

  servicesIndex: {
    meta: {
      title: "Services de sécurité | Alarmes Pro Intec",
      description: "Mise à niveau, systèmes d’alarme, surveillance 24/7, caméras, maison intelligente, panneaux incendie et contrôle d’accès. Grand Montréal. 514 519-0826",
    },
    h1: "Services",
    lead: "Sept services, installés par la même équipe et couverts par la même garantie de 2 ans, pièces et main-d’œuvre.",
    columns: ["Service", "En bref", "Pour"],
  },

  services: {
    upgrade: {
      id: "upgrade",
      name: "Mise à niveau d’un système existant",
      short: "Ajoutez l’application Alarm.com à votre panneau actuel, sans le remplacer.",
      meta: {
        title: "Mise à niveau de système d’alarme | Alarmes Pro Intec",
        description: "Gardez votre panneau DSC, Honeywell, Paradox, Interlogix, DMP ou NAPCO et ajoutez un communicateur cellulaire Alarm.com. Garantie 2 ans.",
      },
      h1: "Gardez votre panneau, ajoutez l’application",
      promise: "Un communicateur cellulaire relie votre système d’alarme actuel à l’application Alarm.com, sans remplacer le panneau.",
      audience: ["residential", "commercial"],
      keyFacts: [
        ["Garantie", "2 ans, pièces et main-d’œuvre"],
        ["Panneaux compatibles", "DSC, Honeywell, Paradox, Interlogix, DMP, NAPCO"],
        ["Remplacement complet", "Non requis"],
        ["Pour", "Résidentiel et commercial"],
      ],
      intro: [
        "Si votre maison ou votre commerce a déjà un système d’alarme, vous n’avez probablement pas besoin de tout remplacer. Nous ajoutons un communicateur cellulaire à votre panneau existant.",
        "Le système communique alors par le réseau cellulaire et fonctionne avec l’application Alarm.com. Vous l’armez et le désarmez à distance, vous recevez les notifications sur votre téléphone, et vos détecteurs restent en place.",
      ],
      included: [
        "Vérification de votre panneau et de vos détecteurs",
        "Installation et programmation du communicateur cellulaire",
        "Activation du compte Alarm.com et configuration de l’application",
        "Essai du système, zone par zone",
        "Formation sur l’application",
        "Certificat de surveillance pour votre assureur, avec la [surveillance 24/7](@monitoring)",
      ],
      specTitle: "Fiche technique",
      spec: [
        ["Panneaux compatibles", "DSC, Honeywell, Paradox, Interlogix, DMP, NAPCO"],
        ["Communication", "Réseau cellulaire (LTE)"],
        ["Application", "Alarm.com"],
        ["Détecteurs existants", "Conservés"],
        ["Panneau existant", "Conservé"],
        ["Clientèle", "Résidentiel et commercial"],
        ["Garantie", "2 ans, pièces et main-d’œuvre"],
      ],
      forWho: {
        residential: "Votre système fonctionne encore, mais vous ne pouvez pas le gérer de votre téléphone, ou il dépend encore d’une ligne téléphonique.",
        commercial: "Vous voulez armer, désarmer et suivre l’alarme de votre commerce à distance, sans changer d’équipement.",
      },
      faq: ["upgrade", "remote", "outage", "warranty"],
      related: ["monitoring", "smarthome", "alarm"],
      deviceAlt: "Communicateur cellulaire générique installé dans un panneau d’alarme",
    },

    alarm: {
      id: "alarm",
      name: "Installation de système d’alarme",
      short: "Un système conçu pour votre propriété, filaire ou sans fil.",
      meta: {
        title: "Installation de système d’alarme | Alarmes Pro Intec",
        description: "Système d’alarme filaire ou sans fil conçu sur mesure pour votre maison ou votre commerce, avec formation et soutien. Garantie 2 ans. 514 519-0826",
      },
      h1: "Un système d’alarme conçu pour votre propriété",
      promise: "Nous concevons, installons et configurons votre système, puis nous vous montrons à vous en servir.",
      audience: ["residential", "commercial"],
      keyFacts: [
        ["Garantie", "2 ans, pièces et main-d’œuvre"],
        ["Installation", "Filaire ou sans fil"],
        ["Panneau", "Écran tactile {iq4}"],
        ["Pour", "Résidentiel et commercial"],
      ],
      intro: [
        "Chaque propriété est différente : nombre d’entrées, fenêtres au rez-de-chaussée, sous-sol, garage. Nous partons de l’évaluation sur place pour choisir les détecteurs et leur emplacement.",
        "Le système se commande depuis le panneau tactile et depuis l’application Alarm.com. Une pile de secours le garde en marche pendant une panne de courant, et le lien cellulaire prend le relais si internet tombe.",
      ],
      included: [
        "Évaluation gratuite sur place",
        "Plan des appareils et soumission écrite",
        "Installation filaire ou sans fil",
        "Configuration et essais",
        "Formation complète sur le panneau et l’application",
        "Soutien continu",
      ],
      specTitle: "Fiche technique",
      spec: [
        ["Détection", "Mouvement, bris de vitre, contacts de porte, fumée, monoxyde de carbone, gaz, dégât d’eau, température"],
        ["Installation", "Filaire, sans fil ou entièrement sans fil"],
        ["Contrôle à distance", "Par LTE et par internet, dans l’application Alarm.com"],
        ["Panne de courant", "Pile de secours"],
        ["Lien de secours", "Le cellulaire prend le relais si internet tombe"],
        ["Panneau", "Écran tactile {iq4}"],
        ["Garantie", "2 ans, pièces et main-d’œuvre"],
      ],
      forWho: {
        residential: "Maisons, plex, condos et appartements. L’option entièrement sans fil évite d’ouvrir les murs dans un logement fini.",
        commercial: "Commerces et bureaux qui veulent un système conçu selon leurs entrées, leurs heures d’ouverture et leurs zones sensibles.",
      },
      faq: ["which", "types", "outage", "remote"],
      related: ["monitoring", "cameras", "smarthome"],
      deviceAlt: "Panneau d’alarme tactile générique fixé au mur",
    },

    monitoring: {
      id: "monitoring",
      name: "Surveillance 24/7",
      short: "Une centrale de surveillance partenaire reçoit vos signaux jour et nuit.",
      meta: {
        title: "Télésurveillance d’alarme 24/7 | Alarmes Pro Intec",
        description: "Surveillance de votre système d’alarme 7 j/7, 24 h/24 par une centrale de surveillance partenaire, par cellulaire ou internet. Maisons et commerces.",
      },
      h1: "Surveillance 24/7 de votre système d’alarme",
      promise: "Quand votre système se déclenche, une centrale de surveillance partenaire reçoit le signal, à toute heure.",
      audience: ["residential", "commercial"],
      keyFacts: [
        ["Centrale", "Centrale de surveillance partenaire"],
        ["Disponibilité", "7 j/7, 24 h/24"],
        ["Communication", "Cellulaire ou internet"],
        ["Pour", "Résidentiel et commercial"],
      ],
      intro: [
        "Votre système envoie chaque alarme à une centrale de surveillance partenaire. La centrale reçoit le signal, communique avec vous et, au besoin, avec les services d’urgence.",
        "Le signal passe par le réseau cellulaire ou par internet. Si votre connexion internet tombe, le cellulaire prend le relais. La surveillance vous donne aussi un certificat à remettre à votre assureur.",
      ],
      included: [
        "Raccordement de votre système à la centrale de surveillance partenaire",
        "Choix du lien de communication : cellulaire ou internet",
        "Liste des personnes à joindre en cas d’alarme",
        "Essai de transmission",
        "Certificat de surveillance pour votre assureur",
      ],
      specTitle: "Fiche technique",
      spec: [
        ["Centrale", "Centrale de surveillance partenaire"],
        ["Disponibilité", "7 j/7, 24 h/24"],
        ["Communication", "Cellulaire (LTE) ou internet"],
        ["Panne de courant", "La pile de secours garde le panneau en marche"],
        ["Certificat pour l’assureur", "Oui"],
        ["Clientèle", "Résidentiel et commercial"],
      ],
      forWho: {
        residential: "Vous voulez qu’une alarme soit prise en charge même quand vous dormez, êtes au travail ou en voyage.",
        commercial: "Votre assureur demande un système surveillé, ou vous voulez qu’une alarme hors des heures d’ouverture soit traitée.",
      },
      faq: ["monitoring", "outage", "upgrade"],
      related: ["upgrade", "alarm", "fire"],
      deviceAlt: "Communicateur générique relié au panneau d’alarme",
    },

    cameras: {
      id: "cameras",
      name: "Caméras de surveillance",
      short: "Caméras Hikvision de 4, 5 ou 8 MP, installées et reliées à votre alarme.",
      meta: {
        title: "Installation de caméras de surveillance | Pro Intec",
        description: "Caméras Hikvision 4, 5 ou 8 MP, vision de nuit noir et blanc ou couleur, objectifs de 30° à 180°, filaires ou Wi-Fi. Évaluation gratuite.",
      },
      h1: "Des caméras placées là où elles servent",
      promise: "Nous choisissons la résolution, l’objectif et l’emplacement de chaque caméra selon ce qu’elle doit voir.",
      audience: ["residential", "commercial"],
      keyFacts: [
        ["Marque", "Hikvision"],
        ["Résolution", "4, 5 ou 8 MP"],
        ["Évaluation", "Gratuite"],
        ["Garantie", "2 ans, pièces et main-d’œuvre"],
      ],
      intro: [
        "Une caméra de 8 MP mal placée voit moins qu’une caméra de 4 MP bien orientée. Nous partons de ce que vous voulez voir : l’entrée, la cour, le stationnement, la caisse.",
        "Les caméras peuvent aussi déclencher des automatisations avec votre système d’alarme.",
      ],
      included: [
        "Évaluation gratuite des zones à couvrir",
        "Choix de la résolution et des objectifs",
        "Installation filaire ou Wi-Fi, avec alimentation",
        "Réglage des angles et de la vision de nuit",
        "Liaison avec votre système d’alarme, au besoin",
        "Formation sur la consultation des images",
      ],
      specTitle: "Fiche technique",
      spec: [
        ["Marque", "Hikvision"],
        ["Résolution", "4 MP, 5 MP ou 8 MP"],
        ["Vision de nuit", "Noir et blanc ou couleur"],
        ["Objectif standard", "30° à 105°"],
        ["Grand angle", "180°"],
        ["Orientation", "Fixe ou ajustable"],
        ["Connexion", "Filaire ou Wi-Fi ; une caméra Wi-Fi doit tout de même être alimentée"],
        ["Avec l’alarme", "Peut déclencher des automatisations"],
      ],
      forWho: {
        residential: "Entrée, cour, allée, garage : voir qui arrive et garder les images d’un événement.",
        commercial: "Entrées, caisse, entrepôt, stationnement : couvrir les zones sensibles avec le bon objectif.",
      },
      extra: [
        {
          id: "objectifs",
          h2: "Choisir l’objectif",
          paras: [
            "Un objectif étroit, près de 30°, voit loin et en détail : une allée, une porte au fond d’une cour.",
            "Un objectif plus large, jusqu’à 105°, couvre une entrée ou une cour entière.",
            "Un grand angle de 180° couvre tout un côté d’un bâtiment avec une seule caméra.",
          ],
        },
      ],
      faq: ["cameras", "remote", "warranty"],
      related: ["alarm", "smarthome", "monitoring"],
      deviceAlt: "Caméra tubulaire générique fixée au mur",
    },

    smarthome: {
      id: "smarthome",
      name: "Maison intelligente",
      short: "Alarme, thermostats, éclairage, portes et eau dans une seule application.",
      meta: {
        title: "Maison intelligente Alarm.com | Alarmes Pro Intec",
        description: "Alarme, thermostats, éclairage, portes, valves d’eau, irrigation, porte de garage, sonnette vidéo et détecteurs d’inondation dans l’application Alarm.com.",
      },
      h1: "Toute la maison dans une seule application",
      promise: "Votre alarme et vos appareils intelligents se gèrent depuis l’application Alarm.com.",
      audience: ["residential"],
      keyFacts: [
        ["Plateforme", "Alarm.com"],
        ["Appareils", "Thermostats, éclairage, portes, valves d’eau, irrigation, portes de garage, sonnettes vidéo, détecteurs d’inondation"],
        ["Garantie", "2 ans, pièces et main-d’œuvre"],
      ],
      intro: [
        "Plutôt qu’une application par appareil, tout passe par Alarm.com : vous voyez l’état de la maison et vous agissez au même endroit.",
        "Les appareils peuvent aussi agir ensemble. Un détecteur d’inondation, par exemple, peut commander la fermeture de la valve d’eau.",
      ],
      included: [
        "Choix des appareils compatibles",
        "Installation et raccordement",
        "Configuration dans l’application Alarm.com",
        "Création de scénarios simples",
        "Formation",
      ],
      specTitle: "Appareils pris en charge",
      spec: [
        ["Alarme", "Armement, désarmement et état des zones"],
        ["Thermostats", "Réglage à distance"],
        ["Éclairage", "Commande à distance et horaires"],
        ["Portes", "État et commande à distance"],
        ["Valves d’eau", "Fermeture à distance ou automatique"],
        ["Irrigation", "Commande et horaires"],
        ["Portes de garage", "État et fermeture à distance"],
        ["Sonnettes vidéo", "Voir et parler à qui sonne"],
        ["Détecteurs d’inondation", "Alerte de fuite"],
      ],
      forWho: {
        residential: "Vous voulez gérer le chauffage, l’éclairage et les accès de la maison à distance, ou être averti d’une fuite pendant une absence.",
      },
      faq: ["smarthome", "remote"],
      related: ["alarm", "upgrade", "cameras"],
      deviceAlt: "Thermostat et panneau tactile génériques",
    },

    fire: {
      id: "fire",
      name: "Raccordement de panneau incendie",
      short: "Panneaux incendie homologués ULC, communication double voie.",
      meta: {
        title: "Raccordement de panneau incendie ULC | Alarmes Pro Intec",
        description: "Raccordement de panneaux d’alarme incendie homologués ULC, avec communication double voie cellulaire et internet, conforme au code. Pour les commerces.",
      },
      h1: "Raccordement de panneau d’alarme incendie",
      promise: "Nous raccordons votre panneau incendie homologué ULC à la surveillance, par deux voies de communication.",
      audience: ["commercial"],
      keyFacts: [
        ["Panneaux", "Homologués ULC"],
        ["Communication", "Double voie : cellulaire et internet"],
        ["Conformité", "Conforme au code"],
        ["Pour", "Commercial seulement"],
      ],
      intro: [
        "Un panneau incendie doit transmettre ses alarmes de façon fiable. Avec la communication double voie, le signal passe par le cellulaire et par internet : si un lien tombe, l’autre reste actif.",
        "Nous commençons par évaluer le bâtiment et le panneau en place. Les travaux suivent le code applicable à votre bâtiment.",
      ],
      included: [
        "Évaluation sur place du bâtiment et du panneau",
        "Installation ou raccordement d’un panneau homologué ULC",
        "Communicateur double voie, cellulaire et internet",
        "Raccordement à la centrale de surveillance partenaire",
        "Essais de transmission",
      ],
      specTitle: "Fiche technique",
      spec: [
        ["Panneaux", "Homologués ULC"],
        ["Voies de communication", "Cellulaire et internet"],
        ["Conformité", "Au code applicable"],
        ["Clientèle", "Commercial seulement"],
        ["Garantie", "2 ans, pièces et main-d’œuvre"],
      ],
      forWho: {
        commercial: "Commerces, bureaux et immeubles qui doivent relier leur alarme incendie à une surveillance fiable.",
      },
      faq: ["fire", "monitoring"],
      related: ["monitoring", "access", "alarm"],
      deviceAlt: "Panneau d’alarme incendie générique",
    },

    access: {
      id: "access",
      name: "Contrôle d’accès",
      short: "Cartes, lecteurs biométriques et claviers Kantech, avec registre des entrées.",
      meta: {
        title: "Contrôle d’accès Kantech | Alarmes Pro Intec",
        description: "Contrôle d’accès Kantech pour commerces et bureaux : cartes, lecteurs biométriques, claviers et registre des entrées. Garantie 2 ans. 514 519-0826",
      },
      h1: "Contrôle d’accès pour votre commerce",
      promise: "Décidez qui entre, où et à quel moment, et consultez qui est passé.",
      audience: ["commercial"],
      keyFacts: [
        ["Marque", "Kantech"],
        ["Identifiants", "Cartes, lecteurs biométriques, claviers"],
        ["Registre", "Chaque entrée est consignée"],
        ["Pour", "Commercial seulement"],
      ],
      intro: [
        "Le contrôle d’accès limite l’entrée de certaines zones aux personnes autorisées. Chaque employé reçoit un identifiant : une carte, une empreinte ou un code.",
        "Quand quelqu’un quitte l’entreprise, vous retirez son accès sans changer de serrure. Le registre vous indique qui est entré, par quelle porte et à quelle heure.",
      ],
      included: [
        "Évaluation des portes et des zones à contrôler",
        "Installation des lecteurs et des contrôleurs",
        "Programmation des identifiants et des horaires",
        "Formation pour gérer les accès",
        "Soutien continu",
      ],
      specTitle: "Fiche technique",
      spec: [
        ["Marque", "Kantech"],
        ["Lecteurs", "Cartes, biométriques, claviers"],
        ["Registre", "Entrées par porte et par personne"],
        ["Clientèle", "Commercial seulement"],
        ["Garantie", "2 ans, pièces et main-d’œuvre"],
      ],
      forWho: {
        commercial: "Commerces, bureaux et immeubles avec des employés, des zones réservées ou plusieurs portes à gérer.",
      },
      faq: ["access"],
      related: ["fire", "cameras", "alarm"],
      deviceAlt: "Lecteur de carte générique à côté d’une porte",
    },
  },

  brands: [
    { id: "dsc", name: "DSC", text: "Votre panneau DSC peut rester en place. Nous y ajoutons un communicateur cellulaire et le système apparaît dans l’application Alarm.com." },
    { id: "honeywell", name: "Honeywell", text: "Les panneaux Honeywell sont compatibles. Le communicateur cellulaire relie le panneau existant à l’application Alarm.com." },
    { id: "paradox", name: "Paradox", text: "Un panneau Paradox peut fonctionner avec Alarm.com grâce à un communicateur cellulaire, sans remplacer les détecteurs." },
    { id: "interlogix", name: "Interlogix", text: "Les systèmes Interlogix sont compatibles. Vous gardez le panneau et les détecteurs, et vous gagnez l’application." },
    { id: "dmp", name: "DMP", text: "Les panneaux DMP, fréquents dans les commerces, peuvent être reliés à Alarm.com par un communicateur cellulaire." },
    { id: "napco", name: "NAPCO", text: "Un panneau NAPCO peut aussi être mis à niveau avec un communicateur cellulaire et l’application Alarm.com." },
  ],

  steps: [
    { title: "Consultation et évaluation", text: "Nous discutons de vos besoins, puis nous visitons la propriété pour repérer les entrées, les zones à couvrir et l’équipement existant." },
    { title: "Conception du système et soumission", text: "Vous recevez un plan des appareils et une soumission écrite." },
    { title: "Installation et intégration", text: "Nous installons l’équipement et le relions à vos appareils existants, s’il y a lieu." },
    { title: "Configuration et essais", text: "Chaque détecteur, caméra et lien de communication est configuré, puis testé." },
    { title: "Formation et remise", text: "Nous vous montrons comment utiliser le panneau et l’application, puis nous vous remettons le système." },
    { title: "Soutien et surveillance continus", text: "Nous restons disponibles 7 j/7, 24 h/24. Si vous avez choisi la surveillance, la centrale partenaire veille sur le système." },
  ],

  faq: {
    meta: {
      title: "Questions fréquentes | Alarmes Pro Intec",
      description: "Réponses sur les systèmes d’alarme, la surveillance, les pannes de courant, la mise à niveau, les caméras, la garantie de 2 ans et le contrôle d’accès.",
    },
    h1: "Questions fréquentes",
    lead: "Une réponse directe d’abord, les détails ensuite. Votre question n’y est pas ? Appelez le {phoneLink}.",
    items: [
      {
        id: "which",
        q: "Comment savoir quel système convient à ma propriété ?",
        a: [
          "Une évaluation gratuite sur place permet de le déterminer : nous regardons la taille, la disposition et les points d’entrée de la propriété, puis nous vous recommandons un système.",
          "Pour préparer la visite, vous pouvez [concevoir votre système en ligne](@design) : l’outil propose des appareils et leur emplacement approximatif.",
        ],
      },
      {
        id: "types",
        q: "Quels types de systèmes d’alarme installez-vous ?",
        a: [
          "Nous installons des systèmes filaires et sans fil, pour les maisons comme pour les commerces.",
          "Selon vos besoins : détecteurs de mouvement, de bris de vitre, contacts de porte, détecteurs de fumée, de monoxyde de carbone, de gaz, de dégât d’eau et de température. Voir [l’installation de système d’alarme](@alarm).",
        ],
      },
      {
        id: "remote",
        q: "Puis-je contrôler mon système à distance ?",
        a: [
          "Oui, avec l’application Alarm.com sur votre téléphone cellulaire.",
          "Vous armez et désarmez le système, recevez les notifications et voyez vos caméras. Le système communique par LTE et par internet.",
        ],
      },
      {
        id: "outage",
        q: "Que se passe-t-il en cas de panne de courant ?",
        a: [
          "Votre système continue de fonctionner grâce à sa pile de secours.",
          "Si la panne coupe aussi votre connexion internet, le lien cellulaire continue d’envoyer les signaux.",
        ],
      },
      {
        id: "monitoring",
        q: "Comment fonctionne la surveillance ?",
        a: [
          "Quand votre système déclenche une alarme, le signal est envoyé à une centrale de surveillance partenaire, qui le reçoit 7 j/7, 24 h/24.",
          "La centrale communique avec vous et, au besoin, avec les services d’urgence. Le signal passe par le réseau cellulaire ou par internet. Voir [la surveillance 24/7](@monitoring).",
        ],
      },
      {
        id: "upgrade",
        q: "Puis-je moderniser mon système d’alarme existant ?",
        a: [
          "Oui, souvent sans remplacer le panneau : nous ajoutons un communicateur cellulaire qui le relie à l’application Alarm.com.",
          "C’est compatible avec les panneaux DSC, Honeywell, Paradox, Interlogix, DMP et NAPCO. Voir [la mise à niveau](@upgrade).",
        ],
      },
      {
        id: "cameras",
        q: "Quels types de caméras installez-vous ?",
        a: [
          "Nous installons des caméras Hikvision de 4, 5 ou 8 MP, pour l’intérieur et l’extérieur.",
          "Vision de nuit noir et blanc ou couleur, objectifs standard de 30° à 105° ou grand angle de 180°, montage fixe ou ajustable, connexion filaire ou Wi-Fi. Voir [les caméras](@cameras).",
        ],
      },
      {
        id: "warranty",
        q: "Offrez-vous une garantie ?",
        a: [
          "Oui : 2 ans, pièces et main-d’œuvre, sur toutes nos installations et tous nos produits.",
          "Une garantie de cette durée, pièces et main-d’œuvre comprises, est unique sur le marché.",
        ],
      },
      {
        id: "smarthome",
        q: "Pouvez-vous intégrer la domotique à mon système de sécurité ?",
        a: [
          "Oui : thermostats, éclairage, portes, porte de garage, valves d’eau, irrigation, sonnette vidéo et détecteurs d’inondation se gèrent dans l’application Alarm.com, avec votre alarme.",
          "Voir [la maison intelligente](@smarthome).",
        ],
      },
      {
        id: "fire",
        q: "Comment se passe l’installation d’un panneau incendie ?",
        a: [
          "Nous évaluons d’abord le bâtiment, puis nous installons ou raccordons un panneau homologué ULC et le relions à la surveillance par deux voies de communication, cellulaire et internet.",
          "Les travaux sont conformes au code. Ce service s’adresse aux commerces. Voir [le raccordement de panneau incendie](@fire).",
        ],
      },
      {
        id: "access",
        q: "Qu’est-ce que le contrôle d’accès et qu’apporte-t-il à mon entreprise ?",
        a: [
          "Le contrôle d’accès limite l’entrée de certaines zones aux personnes autorisées et consigne chaque passage.",
          "Nous installons l’équipement Kantech : cartes, lecteurs biométriques et claviers. Vous retirez un accès sans changer de serrure. Voir [le contrôle d’accès](@access).",
        ],
      },
    ],
  },

  residential: {
    meta: {
      title: "Système d’alarme résidentiel | Alarmes Pro Intec",
      description: "Alarme, caméras, surveillance 24/7 et maison intelligente pour maisons, plex, condos et appartements du Grand Montréal. Garantie 2 ans, pièces et main-d’œuvre.",
    },
    h1: "La sécurité de votre maison",
    lead: "Alarme, caméras, surveillance et maison intelligente pour les maisons, plex, condos et appartements du Grand Montréal et des régions avoisinantes.",
    services: ["upgrade", "alarm", "monitoring", "cameras", "smarthome"],
    sections: [
      {
        h2: "Vous avez déjà un système ?",
        paras: [
          "Commencez par là. Si votre panneau est un DSC, un Honeywell, un Paradox, un Interlogix, un DMP ou un NAPCO, nous pouvons le relier à l’application Alarm.com sans le remplacer. [Voir la mise à niveau](@upgrade).",
        ],
      },
      {
        h2: "Ce qui protège une maison",
        paras: ["Un système résidentiel combine habituellement plusieurs types de détecteurs, selon la maison :"],
        list: [
          "Contacts sur les portes extérieures et détecteurs de mouvement dans les pièces de passage",
          "Détecteurs de bris de vitre près des grandes fenêtres",
          "Fumée et monoxyde de carbone à chaque étage",
          "Gaz, dégât d’eau et température là où le risque existe",
        ],
      },
      {
        h2: "Pendant une panne ou une absence",
        paras: [
          "La pile de secours garde le système en marche pendant une panne de courant, et le lien cellulaire prend le relais si internet tombe. Avec la [surveillance 24/7](@monitoring), une centrale de surveillance partenaire reçoit les alarmes pendant que vous dormez ou voyagez.",
        ],
      },
    ],
  },

  commercial: {
    meta: {
      title: "Système d’alarme commercial | Alarmes Pro Intec",
      description: "Alarme, caméras, contrôle d’accès Kantech, panneaux incendie ULC et surveillance 24/7 pour commerces et bureaux du Grand Montréal. 500+ clients commerciaux.",
    },
    h1: "La sécurité de votre commerce",
    lead: "Alarme, caméras, contrôle d’accès, panneaux incendie et surveillance pour les commerces et les bureaux. Plus de {comClients} clients commerciaux.",
    services: ["access", "fire", "alarm", "cameras", "monitoring", "upgrade"],
    sections: [
      {
        h2: "Qui entre, et quand",
        paras: [
          "Le [contrôle d’accès Kantech](@access) remplace les clés par des cartes, des lecteurs biométriques ou des claviers. Chaque passage est consigné, et un accès se retire sans changer de serrure.",
        ],
      },
      {
        h2: "Incendie : deux voies plutôt qu’une",
        paras: [
          "Nous [raccordons les panneaux incendie](@fire) homologués ULC à la surveillance par cellulaire et par internet, conformément au code.",
        ],
      },
      {
        h2: "Votre panneau actuel peut rester",
        paras: [
          "Beaucoup de commerces ont déjà un panneau DMP, DSC ou Honeywell. Un communicateur cellulaire le relie à l’application Alarm.com, sans remplacement complet. [Voir la mise à niveau](@upgrade).",
        ],
      },
    ],
  },

  company: {
    meta: {
      title: "Entreprise, licence RBQ et garantie | Alarmes Pro Intec",
      description: "Alarmes Pro Intec, installateur de systèmes de sécurité fondé en 2009 à Côte-Saint-Luc. Licence RBQ 5700-1703-01. Garantie 2 ans, pièces et main-d’œuvre.",
    },
    h1: "Alarmes Pro Intec",
    lead: "Installateur de systèmes de sécurité établi à Côte-Saint-Luc depuis {founded}.",
    sections: [
      {
        id: "entreprise",
        h2: "L’entreprise",
        paras: [
          "Alarmes Pro Intec a été fondée en {founded}. L’équipe cumule plus de {experience} ans d’expérience dans le métier.",
          "Nous servons plus de {resClients} clients résidentiels et {comClients} clients commerciaux dans le Grand Montréal et les régions avoisinantes.",
        ],
      },
      {
        id: "licence",
        h2: "Licence et garantie",
        dl: [
          ["Raison sociale", "{legal}"],
          ["Licence RBQ", "{rbq}"],
          ["Garantie", "2 ans, pièces et main-d’œuvre, sur toutes les installations et tous les produits"],
          ["Établie à", "{address}"],
          ["Disponibilité", "7 j/7, 24 h/24"],
          ["Territoire", "{area}"],
        ],
      },
      {
        id: "equipement",
        h2: "L’équipement que nous installons",
        list: [
          "Alarm.com : l’application, la plateforme et les communicateurs",
          "Panneaux IQ4 ({iq4})",
          "Caméras Hikvision",
          "Contrôle d’accès Kantech",
        ],
        paras: ["Les noms de marque appartiennent à leurs propriétaires respectifs."],
      },
    ],
  },

  contact: {
    meta: {
      title: "Nous joindre | Alarmes Pro Intec",
      description: "Appelez Alarmes Pro Intec au 514 519-0826, 7 j/7, 24 h/24, ou écrivez à tech@alarmesprointec.ca. Grand Montréal et régions avoisinantes.",
    },
    h1: "Nous joindre",
    lead: "Le téléphone est le moyen le plus rapide. Nous sommes disponibles 7 j/7, 24 h/24.",
    sections: [
      {
        h2: "Coordonnées",
        dl: [
          ["Téléphone", "{phoneLink}"],
          ["Courriel", "{emailLink}"],
          ["Établie à", "{address}"],
          ["Disponibilité", "7 j/7, 24 h/24"],
          ["Territoire", "{area}"],
        ],
      },
    ],
  },

  quote: {
    meta: {
      title: "Demander une soumission | Alarmes Pro Intec",
      description: "Demandez une soumission pour un système d’alarme, des caméras, la surveillance ou le contrôle d’accès. Évaluation gratuite, sans prix affiché, sans engagement.",
    },
    h1: "Demander une soumission",
    lead: "Quelques questions, puis nous vous joignons pour planifier l’évaluation gratuite. Vous préférez parler à quelqu’un ? Appelez le {phoneLink}.",
    sections: [],
  },

  design: {
    meta: {
      title: "Concevoir mon système d’alarme | Alarmes Pro Intec",
      description: "Indiquez votre type de propriété et vos préoccupations : l’outil propose des appareils et leur emplacement, à confirmer lors de l’évaluation gratuite.",
    },
    h1: "Concevoir mon système",
    lead: "Trois questions. L’outil propose des appareils et leur emplacement approximatif, à confirmer lors de l’évaluation gratuite.",
    steps: {
      property: "Votre propriété",
      concerns: "Ce qui vous préoccupe",
      panel: "Votre système actuel",
      result: "Appareils suggérés",
    },
    propertyTypes: { house: "Maison", condo: "Condo ou appartement", business: "Commerce" },
    concerns: {
      intrusion: "Intrusion",
      fire_co: "Feu et monoxyde de carbone",
      water: "Dégâts d’eau",
      cameras: "Caméras",
      smarthome: "Maison intelligente",
      access: "Contrôle d’accès",
      fire_ulc: "Panneau incendie ULC",
    },
    concernsBusinessOnly: "Commerce seulement",
    panelQuestion: "Avez-vous déjà un panneau d’alarme ?",
    panelNone: "Aucun système",
    panelUnknown: "Je ne sais pas",
    resultEmpty: "Choisissez au moins une préoccupation pour voir les appareils suggérés.",
    resultNote: "Emplacements approximatifs, à confirmer lors de l’évaluation gratuite.",
    devices: {
      communicator: { name: "Communicateur cellulaire Alarm.com", where: "Dans votre panneau existant" },
      panel: { name: "Panneau tactile", where: "Près de l’entrée principale" },
      doorContacts: { name: "Contacts de porte", where: "Chaque porte extérieure" },
      motion: { name: "Détecteurs de mouvement", where: "Pièces de passage : corridor, salon, escalier" },
      glass: { name: "Détecteurs de bris de vitre", where: "Près des grandes fenêtres et des portes-patio" },
      smoke: { name: "Détecteurs de fumée", where: "Chaque étage, près des chambres" },
      co: { name: "Détecteurs de monoxyde de carbone", where: "Près des chambres et des appareils à combustion" },
      flood: { name: "Détecteurs d’inondation", where: "Chauffe-eau, laveuse, sous les éviers" },
      valve: { name: "Valve d’eau commandée", where: "Sur l’entrée d’eau principale" },
      temp: { name: "Détecteur de température", where: "Sous-sol ou pièce peu chauffée" },
      cameraEntry: { name: "Caméra d’entrée", where: "Au-dessus de la porte principale" },
      cameraYard: { name: "Caméra grand angle", where: "Façade arrière, couvrant la cour ou le stationnement" },
      thermostat: { name: "Thermostat intelligent", where: "Pièce principale" },
      doorbell: { name: "Sonnette vidéo", where: "Porte principale" },
      garage: { name: "Commande de porte de garage", where: "Garage" },
      reader: { name: "Lecteurs d’accès Kantech", where: "Portes d’entrée et zones réservées" },
      firePanel: { name: "Raccordement du panneau incendie, double voie", where: "Local technique" },
    },
    send: "Envoyer ma configuration avec ma demande",
  },

  privacy: {
    meta: {
      title: "Politique de confidentialité | Alarmes Pro Intec",
      description: "Comment Alarmes Pro Intec recueille, utilise et conserve vos renseignements personnels, conformément à la Loi 25 du Québec. Responsable : Filip Bonta.",
    },
    h1: "Politique de confidentialité",
    lead: "Ce que nous recueillons, pourquoi, combien de temps et comment exercer vos droits, conformément à la Loi sur la protection des renseignements personnels dans le secteur privé (Loi 25).",
    sections: [
      {
        h2: "Personne responsable",
        paras: [
          "La personne responsable de la protection des renseignements personnels chez Alarmes Pro Intec est {officer}. Vous pouvez la joindre à {emailLink} ou au {phoneLink}.",
        ],
      },
      {
        h2: "Ce que nous recueillons",
        paras: ["Seulement ce que vous inscrivez dans un formulaire de demande :"],
        list: [
          "Nom, téléphone, courriel et code postal",
          "Type de propriété, services souhaités et marque de votre panneau actuel",
          "Votre message et, si vous utilisez l’outil Concevoir mon système, la configuration choisie",
          "La page d’où vient la demande et la date de votre consentement",
        ],
      },
      {
        h2: "Pourquoi",
        paras: [
          "Pour répondre à votre demande, préparer une soumission et planifier l’évaluation. Nous ne vendons pas vos renseignements et ne les utilisons pas à des fins publicitaires.",
        ],
      },
      {
        h2: "Conservation",
        paras: [
          "Les demandes sont conservées {retention}, puis supprimées.",
        ],
      },
      {
        h2: "Fournisseurs",
        paras: [
          "Les demandes sont enregistrées dans une base de données hébergée par Supabase et transmises par courriel à notre équipe. Le site est hébergé par Vercel. Cloudflare Turnstile vérifie que le formulaire est rempli par une personne. Ces fournisseurs peuvent traiter des données à l’extérieur du Québec.",
        ],
      },
      {
        h2: "Témoins et statistiques",
        paras: [
          "Le site n’utilise aucun témoin publicitaire. Les statistiques de fréquentation sont mesurées sans témoin et sans identifier les visiteurs.",
        ],
      },
      {
        h2: "Vos droits",
        paras: [
          "Vous pouvez demander l’accès à vos renseignements, leur correction ou leur suppression, et retirer votre consentement, en écrivant à {emailLink}. Vous pouvez aussi porter plainte auprès de la Commission d’accès à l’information du Québec.",
        ],
      },
    ],
  },

  terms: {
    meta: {
      title: "Conditions d’utilisation | Alarmes Pro Intec",
      description: "Conditions d’utilisation du site d’Alarmes Pro Intec : nature des renseignements, soumissions, marques de commerce et droit applicable au Québec.",
    },
    h1: "Conditions d’utilisation",
    lead: "Les règles qui s’appliquent à l’utilisation de ce site.",
    sections: [
      {
        h2: "Renseignements",
        paras: [
          "Les renseignements du site décrivent nos services de façon générale. Les appareils, leur emplacement et les conditions d’un projet sont confirmés par écrit dans une soumission, après l’évaluation.",
        ],
      },
      {
        h2: "Outil Concevoir mon système",
        paras: [
          "Les suggestions de l’outil sont indicatives. Elles ne constituent ni une soumission ni un engagement.",
        ],
      },
      {
        h2: "Marques de commerce",
        paras: [
          "Alarm.com, Qolsys, Hikvision, Kantech, DSC, Honeywell, Paradox, Interlogix, DMP et NAPCO sont des marques de leurs propriétaires respectifs. Leur mention indique la compatibilité ou l’équipement installé, sans affiliation implicite. Les appareils représentés en 3D sont génériques.",
        ],
      },
      {
        h2: "Droit applicable",
        paras: ["Ces conditions sont régies par les lois du Québec et les lois du Canada qui s’y appliquent."],
      },
    ],
  },

  notFound: {
    title: "Page introuvable | Alarmes Pro Intec",
    h1: "Cette page n’existe pas ou a été déplacée",
    text: "Le site a été refait. Voici les pages principales.",
  },
};

export default fr;
