// English content, translated from content/fr.ts (French is the reference).
import type { LocaleContent } from "./types.ts";

const en: LocaleContent = {
  common: {
    skip: "Skip to content",
    nav: [
      { id: "services", label: "Services" },
      { id: "residential", label: "Residential" },
      { id: "commercial", label: "Commercial" },
      { id: "design", label: "Design" },
      { id: "company", label: "Company" },
      { id: "faq", label: "FAQ" },
    ],
    langSwitch: { label: "Français", aria: "Voir cette page en français" },
    menu: "Menu",
    close: "Close",
    callLabel: "Call",
    ctaQuote: "Get a quote",
    mobileCall: "Call",
    mobileQuote: "Quote",
    breadcrumbHome: "Home",
    footer: {
      tagline: "Alarm systems, cameras, monitoring and access control for homes and businesses.",
      servicesTitle: "Services",
      companyTitle: "About",
      contactTitle: "Contact",
      links: ["company", "residential", "commercial", "design", "faq", "contact", "privacy", "terms"],
      licence: "RBQ licence {rbq}",
      hoursLabel: "Available",
      areaLabel: "Service area",
      rights: "{legal}. All rights reserved.",
      social: "Social media",
    },
    todo: "To confirm",
    related: "Related services",
    faqTitle: "Frequently asked questions",
    quoteTitle: "Request a quote",
    quoteLead: "Tell us about your project. We’ll get back to you to book the free assessment.",
    serviceLabels: { residential: "Residential", commercial: "Commercial only", both: "Residential and commercial" },
    form: {
      service: "Service",
      servicePlaceholder: "Choose a service",
      serviceOther: "I’m not sure yet",
      propertyType: "Property type",
      propertyTypes: { house: "House", condo: "Condo or apartment", business: "Business" },
      needs: "What concerns you",
      needsOptions: {
        intrusion: "Intrusion",
        fire_co: "Fire and carbon monoxide",
        water: "Water damage",
        cameras: "Cameras",
        smarthome: "Smart home",
        access: "Access control",
        fire_ulc: "ULC fire panel",
      },
      brand: "Brand of your current panel",
      brandNone: "I don’t have a system",
      brandUnknown: "I don’t know",
      postal: "Postal code",
      postalHint: "For example H4X 1A5",
      name: "Name",
      phone: "Phone",
      email: "Email",
      contactHint: "Give a phone number, an email or both.",
      message: "Your project",
      messageHint: "Number of floors, entrances, existing equipment, what matters to you.",
      consent: "I agree that Alarmes Pro Intec may use this information to answer my request and prepare a quote. It is kept for {retention}, then deleted. See the [privacy policy](@privacy).",
      optional: "optional",
      submit: "Send my request",
      sending: "Sending",
      successTitle: "Request sent",
      successText: "Thank you. We’ll contact you to book the free assessment. For anything urgent, call {phoneLink}.",
      errorTitle: "Your request was not sent",
      errorText: "A technical problem blocked the request. Your answers are still in the form: try again, call {phoneLink} or email {emailLink}.",
      errors: {
        required: "This field is required.",
        email: "Enter a valid email, for example name@example.ca.",
        phone: "Enter a 10-digit number, for example (514) 519-0826.",
        postal: "Enter a Canadian postal code, for example H4X 1A5.",
        contact: "Give at least a phone number or an email.",
        consent: "Check this box so we can process your request.",
        captcha: "The spam check did not complete. Try again in a few seconds.",
      },
      captchaLabel: "Spam check",
    },
    noscriptForm: "The form needs JavaScript. Call us at {phoneLink} or email {emailLink} with the service, your postal code and the best way to reach you.",
  },

  home: {
    meta: {
      title: "Alarm System Montreal | Alarmes Pro Intec",
      description: "Alarm system installation and upgrades, security cameras, 24/7 monitoring and access control in Greater Montreal. 2-year warranty. (514) 519-0826",
    },
    hero: {
      h1: "Your home sleeps. Your system doesn’t.",
      lead: "Alarmes Pro Intec installs alarm, camera and access control systems for homes and businesses in Greater Montreal and surrounding regions.",
      primary: "Get a quote",
      secondary: "I already have a system",
      phoneLabel: "Or call us, 24/7:",
    },
    watch: {
      h2: "What keeps watch",
      lead: "Every sensor has its place. Here is where we usually install them.",
      items: [
        { name: "Motion", where: "In rooms people pass through: hallway, living room, top of the stairs." },
        { name: "Glass-break", where: "Near large windows and patio doors." },
        { name: "Door contacts", where: "On every exterior door, including the balcony door." },
        { name: "Smoke", where: "On every floor, near bedrooms." },
        { name: "Carbon monoxide", where: "Near bedrooms and fuel-burning appliances." },
        { name: "Gas", where: "Near the stove or the gas inlet." },
        { name: "Water damage", where: "Under the sink, near the water heater and the washer." },
        { name: "Temperature", where: "In the basement or a cold room, to catch freezing." },
      ],
      wireless: "Everything can be installed wireless, without opening walls.",
    },
    signal: {
      h2: "The signal",
      lead: "When a sensor goes off, the alarm follows this path.",
      path: [
        { name: "Your home", text: "The panel receives the alarm from the sensor." },
        { name: "The cellular network", text: "The communicator sends the signal over LTE, or over the internet." },
        { name: "The partner monitoring station", text: "It receives the signal 24/7 and contacts you and, if needed, emergency services." },
        { name: "Your phone", text: "The Alarm.com app also sends you a notification." },
      ],
      outage: {
        h2: "And during a power outage?",
        text: [
          "The backup battery keeps the panel running.",
          "Your internet router shuts off, but the cellular communicator keeps sending signals.",
        ],
        toggleOff: "Simulate a power outage",
        toggleOn: "Restore power",
        statusOn: "Power on: the panel is powered and the signal travels over the internet and cellular.",
        statusOff: "Power outage: the lights are off, the backup battery powers the panel and the signal keeps travelling over cellular.",
        battery: "Backup battery",
      },
    },
    keep: {
      h2: "Keep your panel",
      lead: "Your current system can work with the Alarm.com app. We add a cellular communicator, without replacing the panel.",
      legend: "What brand is your panel?",
      cta: "Request a quote for this panel",
      points: [
        "Compatible with DSC, Honeywell, Paradox, Interlogix, DMP and NAPCO.",
        "Monitoring certificate for your insurer.",
        "For homes and businesses.",
      ],
      more: "[All about upgrades](@upgrade)",
      ctaBrand: "Request a quote for a %s panel",
      status: "%s panel: the communicator is added to the existing panel and the system shows up in the app.",
      statusUnknown: "No problem: we check the brand at the free assessment.",
      appConnected: "%s panel connected",
    },
    cameras: {
      h2: "Cameras",
      lead: "The right lens matters more than the number of cameras.",
      dl: [
        ["Resolution", "4, 5 or 8 MP"],
        ["Lens", "30° to 105° (standard) or 180° (wide)"],
        ["Night vision", "Black-and-white or colour"],
        ["Mount", "Fixed or adjustable"],
        ["Connection", "Wired or Wi-Fi (a Wi-Fi camera still needs power)"],
        ["With the alarm", "Can trigger automations"],
      ],
      more: "[Security cameras](@cameras)",
      lensLabel: "Lens angle",
      lensStops: [
        { deg: 30, text: "Narrow: sees far and in detail, like a driveway or a door at the back of the yard.", valuetext: "30 degrees, narrow" },
        { deg: 105, text: "Wide standard: covers an entrance or a whole yard.", valuetext: "105 degrees, wide standard" },
        { deg: 180, text: "Wide angle: covers an entire side of the building with one camera.", valuetext: "180 degrees, wide angle" },
      ],
      nightLegend: "Night vision",
      nightBW: "Black-and-white",
      nightColour: "Colour",
      nightText: {
        bw: "Black-and-white night vision: the night image is in greyscale.",
        colour: "Colour night vision: the image keeps its colours at night.",
      },
      fovLabel: "%s° field of view",
    },
    smart: {
      h2: "Smart home",
      lead: "Your alarm and your devices, in the same app.",
      items: [
        { name: "Touchscreen panel", text: "Arms and disarms the system and shows the status of every zone." },
        { name: "Thermostat", text: "Adjust it remotely from the app." },
        { name: "Lights", text: "Turn on or off remotely or on a schedule." },
        { name: "Garage door", text: "See whether it’s open and close it remotely." },
        { name: "Video doorbell", text: "See who’s at the door, even when you’re away." },
        { name: "Flood sensor", text: "Warns you of a leak and can control the water valve." },
      ],
      more: "[Smart home](@smarthome)",
    },
    business: {
      h2: "For businesses",
      lead: "A shop on the ground floor, offices upstairs: every door has its own rules.",
      items: [
        { name: "Kantech access control", text: "Cards, biometric readers and keypads at the doors, with a log of every entry." },
        { name: "Fire panel", text: "ULC-approved, connected over cellular and internet, code-compliant." },
        { name: "Alarm, cameras and monitoring", text: "The same systems as at home, adapted to a workplace." },
      ],
      more: "[Business solutions](@commercial)",
    },
    process: { h2: "How it works", lead: "Six steps, from the first visit to ongoing support." },
    proof: {
      h2: "What we guarantee",
      lead: "What you can count on, in writing.",
      dl: [
        ["Warranty", "2 years, parts and labour, on all installations and products. A warranty unique on the market."],
        ["In business since", "{founded}"],
        ["Team experience", "Over {experience} years in the trade"],
        ["Clients", "Over {resClients} residential and {comClients} commercial clients"],
        ["RBQ licence", "{rbq}"],
        ["Availability", "24/7"],
      ],
      reviewsTitle: "Google reviews",
      reviewsText: "Reviews copied as written from our Google profile on December 5, 2026.",
      reviewsLink: "Read all reviews on Google",
    },
    quote: { h2: "Request a quote", lead: "Tell us about your project. We’ll get back to you to book the free assessment." },
    stageAlt: "Model of a Montreal triplex at the blue hour",
    stage: {
      panel: "Existing panel",
      communicator: "Cellular communicator",
      camera: "Bullet camera",
      fov: "105° field of view",
      appTitle: "My home",
      armed: "System armed",
      disarmed: "System disarmed",
    },
  },

  servicesIndex: {
    meta: {
      title: "Security Services | Alarmes Pro Intec",
      description: "Alarm upgrades, alarm systems, 24/7 monitoring, cameras, smart home, fire panels and access control in Greater Montreal. (514) 519-0826",
    },
    h1: "Services",
    lead: "Seven services, installed by the same team and covered by the same 2-year parts and labour warranty.",
    columns: ["Service", "In short", "For"],
  },

  services: {
    upgrade: {
      id: "upgrade",
      name: "Upgrade an existing system",
      short: "Add the Alarm.com app to your current panel, without replacing it.",
      meta: {
        title: "Alarm System Upgrade | Alarmes Pro Intec",
        description: "Keep your DSC, Honeywell, Paradox, Interlogix, DMP or NAPCO panel and add an Alarm.com cellular communicator. 2-year parts and labour warranty.",
      },
      h1: "Keep your panel, add the app",
      promise: "A cellular communicator connects your current alarm system to the Alarm.com app, without replacing the panel.",
      audience: ["residential", "commercial"],
      keyFacts: [
        ["Warranty", "2 years, parts and labour"],
        ["Compatible panels", "DSC, Honeywell, Paradox, Interlogix, DMP, NAPCO"],
        ["Full replacement", "Not needed"],
        ["For", "Residential and commercial"],
      ],
      intro: [
        "If your home or business already has an alarm system, you probably don’t need to replace all of it. We add a cellular communicator to your existing panel.",
        "The system then communicates over the cellular network and works with the Alarm.com app. You arm and disarm it remotely, get notifications on your phone, and your sensors stay in place.",
      ],
      included: [
        "Check of your panel and sensors",
        "Installation and programming of the cellular communicator",
        "Alarm.com account activation and app setup",
        "System test, zone by zone",
        "Training on the app",
        "Monitoring certificate for your insurer, with [24/7 monitoring](@monitoring)",
      ],
      specTitle: "Specifications",
      spec: [
        ["Compatible panels", "DSC, Honeywell, Paradox, Interlogix, DMP, NAPCO"],
        ["Communication", "Cellular network (LTE)"],
        ["App", "Alarm.com"],
        ["Existing sensors", "Kept"],
        ["Existing panel", "Kept"],
        ["Clients", "Residential and commercial"],
        ["Warranty", "2 years, parts and labour"],
      ],
      forWho: {
        residential: "Your system still works, but you can’t manage it from your phone, or it still relies on a phone line.",
        commercial: "You want to arm, disarm and follow your business alarm remotely, without changing equipment.",
      },
      faq: ["upgrade", "remote", "outage", "warranty"],
      related: ["monitoring", "smarthome", "alarm"],
      deviceAlt: "Generic cellular communicator installed in an alarm panel",
    },

    alarm: {
      id: "alarm",
      name: "Alarm system installation",
      short: "A system designed for your property, wired or wireless.",
      meta: {
        title: "Alarm System Installation | Alarmes Pro Intec",
        description: "Wired or wireless alarm system custom-designed for your home or business, with training and support. 2-year parts and labour warranty. (514) 519-0826",
      },
      h1: "An alarm system designed for your property",
      promise: "We design, install and configure your system, then show you how to use it.",
      audience: ["residential", "commercial"],
      keyFacts: [
        ["Warranty", "2 years, parts and labour"],
        ["Installation", "Wired or wireless"],
        ["Panel", "{iq4} touchscreen"],
        ["For", "Residential and commercial"],
      ],
      intro: [
        "Every property is different: number of entrances, ground-floor windows, basement, garage. We start from the on-site assessment to choose the sensors and where they go.",
        "You control the system from the touchscreen panel and from the Alarm.com app. A backup battery keeps it running during a power outage, and the cellular link takes over if the internet goes down.",
      ],
      included: [
        "Free on-site assessment",
        "Device plan and written quote",
        "Wired or wireless installation",
        "Configuration and testing",
        "Full training on the panel and the app",
        "Ongoing support",
      ],
      specTitle: "Specifications",
      spec: [
        ["Detection", "Motion, glass-break, door contacts, smoke, carbon monoxide, gas, water damage, temperature"],
        ["Installation", "Wired, wireless or fully wireless"],
        ["Remote control", "Over LTE and internet, in the Alarm.com app"],
        ["Power outage", "Backup battery"],
        ["Backup link", "Cellular takes over if the internet goes down"],
        ["Panel", "{iq4} touchscreen"],
        ["Warranty", "2 years, parts and labour"],
      ],
      forWho: {
        residential: "Houses, plexes, condos and apartments. The fully wireless option avoids opening walls in a finished home.",
        commercial: "Shops and offices that want a system designed around their entrances, opening hours and sensitive areas.",
      },
      faq: ["which", "types", "outage", "remote"],
      related: ["monitoring", "cameras", "smarthome"],
      deviceAlt: "Generic wall-mounted touchscreen alarm panel",
    },

    monitoring: {
      id: "monitoring",
      name: "24/7 monitoring",
      short: "A partner monitoring station receives your signals day and night.",
      meta: {
        title: "24/7 Alarm Monitoring | Alarmes Pro Intec",
        description: "24/7 monitoring of your alarm system by a partner monitoring station, over cellular or internet. For homes and businesses in Greater Montreal.",
      },
      h1: "24/7 monitoring of your alarm system",
      promise: "When your system goes off, a partner monitoring station receives the signal, at any hour.",
      audience: ["residential", "commercial"],
      keyFacts: [
        ["Station", "Partner monitoring station"],
        ["Availability", "24/7"],
        ["Communication", "Cellular or internet"],
        ["For", "Residential and commercial"],
      ],
      intro: [
        "Your system sends every alarm to a partner monitoring station. The station receives the signal and contacts you and, if needed, emergency services.",
        "The signal travels over the cellular network or the internet. If your internet connection goes down, cellular takes over. Monitoring also gives you a certificate for your insurer.",
      ],
      included: [
        "Connection of your system to the partner monitoring station",
        "Choice of communication link: cellular or internet",
        "List of people to contact in case of an alarm",
        "Transmission test",
        "Monitoring certificate for your insurer",
      ],
      specTitle: "Specifications",
      spec: [
        ["Station", "Partner monitoring station"],
        ["Availability", "24/7"],
        ["Communication", "Cellular (LTE) or internet"],
        ["Power outage", "The backup battery keeps the panel running"],
        ["Certificate for your insurer", "Yes"],
        ["Clients", "Residential and commercial"],
      ],
      forWho: {
        residential: "You want an alarm to be handled even while you sleep, work or travel.",
        commercial: "Your insurer requires a monitored system, or you want after-hours alarms handled.",
      },
      faq: ["monitoring", "outage", "upgrade"],
      related: ["upgrade", "alarm", "fire"],
      deviceAlt: "Generic communicator connected to the alarm panel",
    },

    cameras: {
      id: "cameras",
      name: "Security cameras",
      short: "4, 5 or 8 MP Hikvision cameras, installed and linked to your alarm.",
      meta: {
        title: "Security Camera Installation | Alarmes Pro Intec",
        description: "4, 5 or 8 MP Hikvision cameras, black-and-white or colour night vision, 30° to 180° lenses, wired or Wi-Fi. Free assessment. (514) 519-0826",
      },
      h1: "Cameras placed where they’re useful",
      promise: "We choose each camera’s resolution, lens and position based on what it needs to see.",
      audience: ["residential", "commercial"],
      keyFacts: [
        ["Brand", "Hikvision"],
        ["Resolution", "4, 5 or 8 MP"],
        ["Assessment", "Free"],
        ["Warranty", "2 years, parts and labour"],
      ],
      intro: [
        "A badly placed 8 MP camera sees less than a well-aimed 4 MP one. We start from what you want to see: the entrance, the yard, the parking lot, the cash counter.",
        "Cameras can also trigger automations with your alarm system.",
      ],
      included: [
        "Free assessment of the areas to cover",
        "Choice of resolution and lenses",
        "Wired or Wi-Fi installation, with power",
        "Angle and night-vision adjustment",
        "Link with your alarm system, if needed",
        "Training on viewing footage",
      ],
      specTitle: "Specifications",
      spec: [
        ["Brand", "Hikvision"],
        ["Resolution", "4 MP, 5 MP or 8 MP"],
        ["Night vision", "Black-and-white or colour"],
        ["Standard lens", "30° to 105°"],
        ["Wide lens", "180°"],
        ["Mount", "Fixed or adjustable"],
        ["Connection", "Wired or Wi-Fi; a Wi-Fi camera still needs power"],
        ["With the alarm", "Can trigger automations"],
      ],
      forWho: {
        residential: "Entrance, yard, driveway, garage: see who arrives and keep footage of an event.",
        commercial: "Entrances, cash counter, storage, parking: cover sensitive areas with the right lens.",
      },
      extra: [
        {
          id: "lenses",
          h2: "Choosing the lens",
          paras: [
            "A narrow lens, near 30°, sees far and in detail: a driveway, a door at the back of a yard.",
            "A wider lens, up to 105°, covers an entrance or a whole yard.",
            "A 180° wide lens covers an entire side of a building with a single camera.",
          ],
        },
      ],
      faq: ["cameras", "remote", "warranty"],
      related: ["alarm", "smarthome", "monitoring"],
      deviceAlt: "Generic bullet camera mounted on a wall",
    },

    smarthome: {
      id: "smarthome",
      name: "Smart home",
      short: "Alarm, thermostats, lights, doors and water in one app.",
      meta: {
        title: "Alarm.com Smart Home | Alarmes Pro Intec",
        description: "Alarm, thermostats, lights, doors, water valves, irrigation, garage doors, video doorbells and flood sensors, all in the Alarm.com app.",
      },
      h1: "Your whole home in one app",
      promise: "You manage your alarm and your smart devices from the Alarm.com app.",
      audience: ["residential"],
      keyFacts: [
        ["Platform", "Alarm.com"],
        ["Devices", "Thermostats, lights, doors, water valves, irrigation, garage doors, video doorbells, flood sensors"],
        ["Warranty", "2 years, parts and labour"],
      ],
      intro: [
        "Instead of one app per device, everything goes through Alarm.com: you see the state of the house and act in one place.",
        "Devices can also work together. A flood sensor, for example, can trigger the water valve to close.",
      ],
      included: [
        "Choice of compatible devices",
        "Installation and connection",
        "Setup in the Alarm.com app",
        "Simple scenes",
        "Training",
      ],
      specTitle: "Supported devices",
      spec: [
        ["Alarm", "Arming, disarming and zone status"],
        ["Thermostats", "Remote adjustment"],
        ["Lights", "Remote control and schedules"],
        ["Doors", "Status and remote control"],
        ["Water valves", "Remote or automatic shut-off"],
        ["Irrigation", "Control and schedules"],
        ["Garage doors", "Status and remote closing"],
        ["Video doorbells", "See and talk to whoever rings"],
        ["Flood sensors", "Leak alerts"],
      ],
      forWho: {
        residential: "You want to manage heating, lights and access remotely, or be warned of a leak while you’re away.",
      },
      faq: ["smarthome", "remote"],
      related: ["alarm", "upgrade", "cameras"],
      deviceAlt: "Generic thermostat and touchscreen panel",
    },

    fire: {
      id: "fire",
      name: "Fire panel connection",
      short: "ULC-approved fire panels, dual-path communication.",
      meta: {
        title: "ULC Fire Panel Connection | Alarmes Pro Intec",
        description: "Connection of ULC-approved fire alarm panels with dual-path cellular and internet communication, code-compliant. For businesses in Greater Montreal.",
      },
      h1: "Fire alarm panel connection",
      promise: "We connect your ULC-approved fire panel to monitoring over two communication paths.",
      audience: ["commercial"],
      keyFacts: [
        ["Panels", "ULC-approved"],
        ["Communication", "Dual-path: cellular and internet"],
        ["Compliance", "Code-compliant"],
        ["For", "Commercial only"],
      ],
      intro: [
        "A fire panel has to transmit its alarms reliably. With dual-path communication, the signal travels over cellular and over the internet: if one link goes down, the other stays active.",
        "We start by assessing the building and the existing panel. The work follows the code that applies to your building.",
      ],
      included: [
        "On-site assessment of the building and panel",
        "Installation or connection of a ULC-approved panel",
        "Dual-path communicator, cellular and internet",
        "Connection to the partner monitoring station",
        "Transmission tests",
      ],
      specTitle: "Specifications",
      spec: [
        ["Panels", "ULC-approved"],
        ["Communication paths", "Cellular and internet"],
        ["Compliance", "With the applicable code"],
        ["Clients", "Commercial only"],
        ["Warranty", "2 years, parts and labour"],
      ],
      forWho: {
        commercial: "Shops, offices and buildings that need their fire alarm connected to reliable monitoring.",
      },
      faq: ["fire", "monitoring"],
      related: ["monitoring", "access", "alarm"],
      deviceAlt: "Generic fire alarm panel",
    },

    access: {
      id: "access",
      name: "Access control",
      short: "Kantech cards, biometric readers and keypads, with an entry log.",
      meta: {
        title: "Kantech Access Control | Alarmes Pro Intec",
        description: "Kantech access control for shops and offices: cards, biometric readers, keypads and entry logs. 2-year parts and labour warranty. (514) 519-0826",
      },
      h1: "Access control for your business",
      promise: "Decide who gets in, where and when, and see who came through.",
      audience: ["commercial"],
      keyFacts: [
        ["Brand", "Kantech"],
        ["Credentials", "Cards, biometric readers, keypads"],
        ["Log", "Every entry is recorded"],
        ["For", "Commercial only"],
      ],
      intro: [
        "Access control limits entry to certain areas to authorized people. Each employee gets a credential: a card, a fingerprint or a code.",
        "When someone leaves the company, you remove their access without changing the locks. The log tells you who came in, through which door and at what time.",
      ],
      included: [
        "Assessment of the doors and areas to control",
        "Installation of readers and controllers",
        "Programming of credentials and schedules",
        "Training to manage access",
        "Ongoing support",
      ],
      specTitle: "Specifications",
      spec: [
        ["Brand", "Kantech"],
        ["Readers", "Card, biometric, keypad"],
        ["Log", "Entries by door and by person"],
        ["Clients", "Commercial only"],
        ["Warranty", "2 years, parts and labour"],
      ],
      forWho: {
        commercial: "Shops, offices and buildings with staff, restricted areas or several doors to manage.",
      },
      faq: ["access"],
      related: ["fire", "cameras", "alarm"],
      deviceAlt: "Generic card reader next to a door",
    },
  },

  brands: [
    { id: "dsc", name: "DSC", text: "Your DSC panel can stay. We add a cellular communicator and the system shows up in the Alarm.com app." },
    { id: "honeywell", name: "Honeywell", text: "Honeywell panels are compatible. The cellular communicator connects the existing panel to the Alarm.com app." },
    { id: "paradox", name: "Paradox", text: "A Paradox panel can work with Alarm.com through a cellular communicator, without replacing the sensors." },
    { id: "interlogix", name: "Interlogix", text: "Interlogix systems are compatible. You keep the panel and the sensors, and you gain the app." },
    { id: "dmp", name: "DMP", text: "DMP panels, common in businesses, can be connected to Alarm.com with a cellular communicator." },
    { id: "napco", name: "NAPCO", text: "A NAPCO panel can also be upgraded with a cellular communicator and the Alarm.com app." },
  ],

  steps: [
    { title: "Consultation and assessment", text: "We talk about your needs, then visit the property to identify entrances, areas to cover and existing equipment." },
    { title: "System design and proposal", text: "You receive a device plan and a written quote." },
    { title: "Installation and integration", text: "We install the equipment and connect it to your existing devices, where applicable." },
    { title: "Configuration and testing", text: "Every sensor, camera and communication link is configured, then tested." },
    { title: "Training and handover", text: "We show you how to use the panel and the app, then hand the system over to you." },
    { title: "Ongoing support and monitoring", text: "We remain available 24/7. If you chose monitoring, the partner station watches over the system." },
  ],

  faq: {
    meta: {
      title: "Frequently Asked Questions | Alarmes Pro Intec",
      description: "Answers on alarm systems, monitoring, power outages, upgrading an existing system, cameras, the 2-year warranty and access control.",
    },
    h1: "Frequently asked questions",
    lead: "A direct answer first, details after. Don’t see your question? Call {phoneLink}.",
    items: [
      {
        id: "which",
        q: "How do I know which system fits my property?",
        a: [
          "A free on-site assessment tells us: we look at the property’s size, layout and entry points, then recommend a system.",
          "To prepare for the visit, you can [design your system online](@design): the tool suggests devices and their approximate location.",
        ],
      },
      {
        id: "types",
        q: "What types of alarm systems do you install?",
        a: [
          "We install wired and wireless systems, for homes and businesses alike.",
          "Depending on your needs: motion, glass-break and door sensors, smoke, carbon monoxide, gas, water damage and temperature detectors. See [alarm system installation](@alarm).",
        ],
      },
      {
        id: "remote",
        q: "Can I control my system remotely?",
        a: [
          "Yes, with the Alarm.com app on your phone.",
          "You arm and disarm the system, receive notifications and view your cameras. The system communicates over LTE and the internet.",
        ],
      },
      {
        id: "outage",
        q: "What happens during a power outage?",
        a: [
          "Your system keeps working on its backup battery.",
          "If the outage also cuts your internet connection, the cellular link keeps sending signals.",
        ],
      },
      {
        id: "monitoring",
        q: "How does monitoring work?",
        a: [
          "When your system triggers an alarm, the signal goes to a partner monitoring station, which receives it 24/7.",
          "The station contacts you and, if needed, emergency services. The signal travels over the cellular network or the internet. See [24/7 monitoring](@monitoring).",
        ],
      },
      {
        id: "upgrade",
        q: "Can I upgrade my existing alarm system?",
        a: [
          "Yes, often without replacing the panel: we add a cellular communicator that connects it to the Alarm.com app.",
          "It works with DSC, Honeywell, Paradox, Interlogix, DMP and NAPCO panels. See [upgrades](@upgrade).",
        ],
      },
      {
        id: "cameras",
        q: "What types of cameras do you install?",
        a: [
          "We install 4, 5 or 8 MP Hikvision cameras, for indoor and outdoor use.",
          "Black-and-white or colour night vision, 30° to 105° standard or 180° wide lenses, fixed or adjustable mounts, wired or Wi-Fi. See [cameras](@cameras).",
        ],
      },
      {
        id: "warranty",
        q: "Do you offer a warranty?",
        a: [
          "Yes: 2 years, parts and labour, on all our installations and products.",
          "A warranty of this length, covering both parts and labour, is unique on the market.",
        ],
      },
      {
        id: "smarthome",
        q: "Can you integrate smart home devices with my security system?",
        a: [
          "Yes: thermostats, lights, doors, garage doors, water valves, irrigation, video doorbells and flood sensors are managed in the Alarm.com app, together with your alarm.",
          "See [smart home](@smarthome).",
        ],
      },
      {
        id: "fire",
        q: "How does a fire panel installation work?",
        a: [
          "We first assess the building, then install or connect a ULC-approved panel and link it to monitoring over two communication paths, cellular and internet.",
          "The work is code-compliant. This service is for businesses. See [fire panel connection](@fire).",
        ],
      },
      {
        id: "access",
        q: "What is access control and how does it benefit my business?",
        a: [
          "Access control limits entry to certain areas to authorized people and records every entry.",
          "We install Kantech equipment: cards, biometric readers and keypads. You remove someone’s access without changing the locks. See [access control](@access).",
        ],
      },
    ],
  },

  residential: {
    meta: {
      title: "Home Alarm Systems | Alarmes Pro Intec",
      description: "Alarm, cameras, 24/7 monitoring and smart home for houses, plexes, condos and apartments in Greater Montreal. 2-year parts and labour warranty.",
    },
    h1: "Security for your home",
    lead: "Alarm, cameras, monitoring and smart home for houses, plexes, condos and apartments in Greater Montreal and surrounding regions.",
    services: ["upgrade", "alarm", "monitoring", "cameras", "smarthome"],
    sections: [
      {
        h2: "Already have a system?",
        paras: [
          "Start there. If your panel is a DSC, Honeywell, Paradox, Interlogix, DMP or NAPCO, we can connect it to the Alarm.com app without replacing it. [See upgrades](@upgrade).",
        ],
      },
      {
        h2: "What protects a home",
        paras: ["A residential system usually combines several types of sensors, depending on the house:"],
        list: [
          "Contacts on exterior doors and motion sensors in rooms people pass through",
          "Glass-break sensors near large windows",
          "Smoke and carbon monoxide on every floor",
          "Gas, water damage and temperature where the risk exists",
        ],
      },
      {
        h2: "During an outage or while you’re away",
        paras: [
          "The backup battery keeps the system running during a power outage, and the cellular link takes over if the internet goes down. With [24/7 monitoring](@monitoring), a partner monitoring station receives alarms while you sleep or travel.",
        ],
      },
    ],
  },

  commercial: {
    meta: {
      title: "Commercial Alarm Systems | Alarmes Pro Intec",
      description: "Alarm, cameras, Kantech access control, ULC fire panels and 24/7 monitoring for shops and offices in Greater Montreal. 500+ commercial clients.",
    },
    h1: "Security for your business",
    lead: "Alarm, cameras, access control, fire panels and monitoring for shops and offices. Over {comClients} commercial clients.",
    services: ["access", "fire", "alarm", "cameras", "monitoring", "upgrade"],
    sections: [
      {
        h2: "Who gets in, and when",
        paras: [
          "[Kantech access control](@access) replaces keys with cards, biometric readers or keypads. Every entry is logged, and access can be removed without changing the locks.",
        ],
      },
      {
        h2: "Fire: two paths instead of one",
        paras: [
          "We [connect ULC-approved fire panels](@fire) to monitoring over cellular and internet, in compliance with the code.",
        ],
      },
      {
        h2: "Your current panel can stay",
        paras: [
          "Many businesses already have a DMP, DSC or Honeywell panel. A cellular communicator connects it to the Alarm.com app, without a full replacement. [See upgrades](@upgrade).",
        ],
      },
    ],
  },

  company: {
    meta: {
      title: "Company, RBQ Licence and Warranty | Alarmes Pro Intec",
      description: "Alarmes Pro Intec, security system installer founded in 2009 in Côte-Saint-Luc. RBQ licence 5700-1703-01. 2-year parts and labour warranty.",
    },
    h1: "Alarmes Pro Intec",
    lead: "Security system installer based in Côte-Saint-Luc since {founded}.",
    sections: [
      {
        id: "company",
        h2: "The company",
        paras: [
          "Alarmes Pro Intec was founded in {founded}. The team has over {experience} years of combined experience in the trade.",
          "We serve over {resClients} residential and {comClients} commercial clients in Greater Montreal and surrounding regions.",
        ],
      },
      {
        id: "licence",
        h2: "Licence and warranty",
        dl: [
          ["Legal name", "{legal}"],
          ["RBQ licence", "{rbq}"],
          ["Warranty", "2 years, parts and labour, on all installations and products"],
          ["Based in", "{address}"],
          ["Availability", "24/7"],
          ["Service area", "{area}"],
        ],
      },
      {
        id: "equipment",
        h2: "The equipment we install",
        list: [
          "Alarm.com: the app, the platform and the communicators",
          "IQ4 panels ({iq4})",
          "Hikvision cameras",
          "Kantech access control",
        ],
        paras: ["Brand names belong to their respective owners."],
      },
    ],
  },

  contact: {
    meta: {
      title: "Contact | Alarmes Pro Intec",
      description: "Call Alarmes Pro Intec at (514) 519-0826, 24/7, or email tech@alarmesprointec.ca. Greater Montreal and surrounding regions.",
    },
    h1: "Contact us",
    lead: "Calling is the fastest way. We’re available 24/7.",
    sections: [
      {
        h2: "Contact details",
        dl: [
          ["Phone", "{phoneLink}"],
          ["Email", "{emailLink}"],
          ["Based in", "{address}"],
          ["Availability", "24/7"],
          ["Service area", "{area}"],
        ],
      },
    ],
  },

  quote: {
    meta: {
      title: "Request a Quote | Alarmes Pro Intec",
      description: "Request a quote for an alarm system, cameras, monitoring or access control. Free assessment, no obligation. Greater Montreal. (514) 519-0826",
    },
    h1: "Request a quote",
    lead: "A few questions, then we contact you to book the free assessment. Prefer to talk to someone? Call {phoneLink}.",
    sections: [],
  },

  design: {
    meta: {
      title: "Design Your Alarm System | Alarmes Pro Intec",
      description: "Tell us your property type and concerns: the tool suggests devices and where they go, to be confirmed at the free assessment.",
    },
    h1: "Design your system",
    lead: "Three questions. The tool suggests devices and their approximate location, to be confirmed at the free assessment.",
    steps: {
      property: "Your property",
      concerns: "What concerns you",
      panel: "Your current system",
      result: "Suggested devices",
    },
    propertyTypes: { house: "House", condo: "Condo or apartment", business: "Business" },
    concerns: {
      intrusion: "Intrusion",
      fire_co: "Fire and carbon monoxide",
      water: "Water damage",
      cameras: "Cameras",
      smarthome: "Smart home",
      access: "Access control",
      fire_ulc: "ULC fire panel",
    },
    concernsBusinessOnly: "Business only",
    panelQuestion: "Do you already have an alarm panel?",
    panelNone: "No system",
    panelUnknown: "I don’t know",
    resultEmpty: "Choose at least one concern to see suggested devices.",
    resultNote: "Approximate locations, to be confirmed at the free assessment.",
    devices: {
      communicator: { name: "Alarm.com cellular communicator", where: "Inside your existing panel" },
      panel: { name: "Touchscreen panel", where: "Near the main entrance" },
      doorContacts: { name: "Door contacts", where: "Every exterior door" },
      motion: { name: "Motion sensors", where: "Rooms people pass through: hallway, living room, stairs" },
      glass: { name: "Glass-break sensors", where: "Near large windows and patio doors" },
      smoke: { name: "Smoke detectors", where: "Every floor, near bedrooms" },
      co: { name: "Carbon monoxide detectors", where: "Near bedrooms and fuel-burning appliances" },
      flood: { name: "Flood sensors", where: "Water heater, washer, under sinks" },
      valve: { name: "Controlled water valve", where: "On the main water inlet" },
      temp: { name: "Temperature sensor", where: "Basement or cold room" },
      cameraEntry: { name: "Entrance camera", where: "Above the main door" },
      cameraYard: { name: "Wide-angle camera", where: "Back wall, covering the yard or parking" },
      thermostat: { name: "Smart thermostat", where: "Main room" },
      doorbell: { name: "Video doorbell", where: "Main door" },
      garage: { name: "Garage door control", where: "Garage" },
      reader: { name: "Kantech access readers", where: "Entrance doors and restricted areas" },
      firePanel: { name: "Fire panel connection, dual-path", where: "Technical room" },
    },
    send: "Send my configuration with my request",
  },

  privacy: {
    meta: {
      title: "Privacy Policy | Alarmes Pro Intec",
      description: "How Alarmes Pro Intec collects, uses and keeps your personal information, in line with Quebec’s Law 25. Person in charge: Filip Bonta.",
    },
    h1: "Privacy policy",
    lead: "What we collect, why, for how long and how to exercise your rights, under Quebec’s Act respecting the protection of personal information in the private sector (Law 25).",
    sections: [
      {
        h2: "Person in charge",
        paras: [
          "The person in charge of the protection of personal information at Alarmes Pro Intec is {officer}. You can reach them at {emailLink} or {phoneLink}.",
        ],
      },
      {
        h2: "What we collect",
        paras: ["Only what you enter in a request form:"],
        list: [
          "Name, phone, email and postal code",
          "Property type, services wanted and the brand of your current panel",
          "Your message and, if you use the Design your system tool, the configuration you chose",
          "The page the request came from and the date of your consent",
        ],
      },
      {
        h2: "Why",
        paras: [
          "To answer your request, prepare a quote and book the assessment. We don’t sell your information and don’t use it for advertising.",
        ],
      },
      {
        h2: "Retention",
        paras: ["Requests are kept for {retention}, then deleted."],
      },
      {
        h2: "Service providers",
        paras: [
          "Requests are stored in a database hosted by Supabase and emailed to our team. The site is hosted by Vercel. Cloudflare Turnstile checks that a person is filling in the form. These providers may process data outside Quebec.",
        ],
      },
      {
        h2: "Cookies and statistics",
        paras: [
          "The site uses no advertising cookies. Visit statistics are measured without cookies and without identifying visitors.",
        ],
      },
      {
        h2: "Your rights",
        paras: [
          "You can ask to access, correct or delete your information, and withdraw your consent, by writing to {emailLink}. You can also file a complaint with the Commission d’accès à l’information du Québec.",
        ],
      },
    ],
  },

  terms: {
    meta: {
      title: "Terms of Use | Alarmes Pro Intec",
      description: "Terms of use for the Alarmes Pro Intec website: nature of the information, quotes, trademarks and governing law in Quebec.",
    },
    h1: "Terms of use",
    lead: "The rules that apply when you use this site.",
    sections: [
      {
        h2: "Information",
        paras: [
          "The information on this site describes our services in general terms. Devices, their placement and the terms of a project are confirmed in writing in a quote, after the assessment.",
        ],
      },
      {
        h2: "Design your system tool",
        paras: ["The tool’s suggestions are for guidance only. They are neither a quote nor a commitment."],
      },
      {
        h2: "Trademarks",
        paras: [
          "Alarm.com, Qolsys, Hikvision, Kantech, DSC, Honeywell, Paradox, Interlogix, DMP and NAPCO are trademarks of their respective owners. They are named to indicate compatibility or installed equipment, with no implied affiliation. Devices shown in 3D are generic.",
        ],
      },
      {
        h2: "Governing law",
        paras: ["These terms are governed by the laws of Quebec and the federal laws of Canada that apply there."],
      },
    ],
  },

  notFound: {
    title: "Page not found | Alarmes Pro Intec",
    h1: "This page doesn’t exist or has moved",
    text: "The site has been rebuilt. Here are the main pages.",
  },
};

export default en;
