/**
 * Configuración y textos de la landing pública de DogoSoft.
 * Precios: fuente única para tarjetas, comparativa y SEO. Alinear con Suscripción / GET /billing/plans.
 */
export const siteConfig = {
  name: 'DogoSoft',
  brand: 'DogoSoft',
  product: 'DogoSoft',
  email: 'contacto@dogosoft.com',
  signupUrl: 'https://www.dogosoft.app/registro',
  loginUrl: 'https://www.dogosoft.app/login',
  subscriptionUrl: 'https://www.dogosoft.app/login',
  demoCartaUrl: '',
  whatsappUrl:
    'https://wa.me/5491121566878?text=' +
    encodeURIComponent('Hola, quiero saber más de DogoSoft'),
  whatsappLabel: '11 2156-6878',
  enterpriseWhatsappUrl:
    'https://wa.me/5491121566878?text=' +
    encodeURIComponent('Hola, quiero pedir presupuesto multisucursal Enterprise'),
  instagramUrl: '',
  trialDays: 14,
  trialLabel: '14 días',
  prices: {
    starter: 14900,
    starterLabel: '$ 14.900',
    proAgents: 68900,
    proAgentsLabel: '$ 68.900'
  },
  pricesInAppNote:
    'Precios mensuales en pesos argentinos (ARS). Starter y Pro + Agents se muestran abajo; el detalle final lo confirmás en Suscripción dentro de la app.',
  heroLegal:
    'Prueba gratis 14 días. Después elegís plan desde Suscripción. Starter desde $ 14.900/mes · Pro + Agents $ 68.900/mes (ARS, catálogo vigente).'
} as const;

export interface Plan {
  id: 'starter' | 'proAgents' | 'enterprise';
  name: string;
  tag?: string;
  /** null = no mostrar monto fijo en la landing */
  price: string | null;
  priceHint?: string;
  contactUrl?: string;
  blurb: string;
  features: string[];
  cta: string;
  highlighted: boolean;
  available: boolean;
}

export const subscriptionPlans: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: siteConfig.prices.starterLabel,
    blurb: 'Carta o tienda online con link y QR. El pedido cierra por WhatsApp.',
    features: [
      'Carta / tienda online y QR',
      'Tus colores y tu logo',
      'Sin comisión por pedido en la web'
    ],
    cta: 'Solo carta online',
    highlighted: false,
    available: true
  },
  {
    id: 'proAgents',
    name: 'Pro + Agents',
    tag: '14 días gratis',
    price: siteConfig.prices.proAgentsLabel,
    blurb: 'Todo el sistema: ventas, stock, compras, tesorería, reportes y modo Pro + Agents (/ia).',
    features: [
      'POS, stock, compras y tesorería',
      'Tienda online y pedidos en sistema',
      'Agentes IA sobre tus datos reales',
      'Modo proveedor según configuración'
    ],
    cta: 'Empezar 14 días gratis',
    highlighted: true,
    available: true
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: null,
    priceHint: 'A presupuesto',
    blurb: 'Cadenas y franquicias: licencias por local, consolidado multisucursal e implementación a medida.',
    features: [
      'Licencias por local',
      'Consolidado multisucursal',
      'Implementación y soporte a medida',
      'Sin comisión por pedido en la web'
    ],
    cta: 'Pedir presupuesto multisucursal',
    contactUrl: siteConfig.enterpriseWhatsappUrl,
    highlighted: false,
    available: true
  }
];

export const trialPaths = [
  {
    title: 'Gestionar mi local y vender',
    text: `Trial 14 días de Pro + Agents: operación completa y agentes IA. Luego ${siteConfig.prices.proAgentsLabel}/mes.`,
    cta: 'Empezar 14 días gratis',
    primary: true
  },
  {
    title: 'Solo carta o tienda online',
    text: `Trial 14 días de Starter: presencia web y cierre por WhatsApp. Luego ${siteConfig.prices.starterLabel}/mes.`,
    cta: 'Solo carta online',
    primary: false
  }
] as const;

export const landingRubros = [
  {
    icon: 'restaurant',
    title: 'Gastronomía',
    text: 'Cocina, mesas, delivery y pedidos con estados. Agente IA Jefe de cocina.'
  },
  {
    icon: 'storefront',
    title: 'Kiosco',
    text: 'Venta rápida en mostrador (POS). Sin cocina obligatoria.'
  },
  {
    icon: 'store',
    title: 'Multirubro',
    text: 'POS + tienda online (link/QR) y promociones. En IA lo atiende el Encargado.'
  },
  {
    icon: 'shopping_basket',
    title: 'Minimercado',
    text: 'Códigos EAN, góndola, mermas y foco en stock y reposición.'
  },
  {
    icon: 'handshake',
    title: 'Solo negocios (B2B)',
    text: 'Venta a comercios, clientes mayoristas, elaboración y POS proveedor.'
  }
] as const;

export const landingModuleGroups = [
  {
    title: 'Vender',
    icon: 'point_of_sale',
    items: [
      'Punto de venta (POS) y registro de ventas',
      'Pedidos (gastronomía / delivery según perfil)',
      'Tienda online y carta pública (link y QR)',
      'Clientes, fiado y delivery'
    ]
  },
  {
    title: 'Stock y compras',
    icon: 'inventory_2',
    items: [
      'Inventario, ajustes, mermas y conteos',
      'Proveedores y órdenes de compra',
      'Listas de precio de compra',
      'Recetas y productos elaborados (según configuración)'
    ]
  },
  {
    title: 'Precios y promos',
    icon: 'sell',
    items: [
      'Listas de precios y márgenes',
      'Promos por producto y del comercio (según rubro)'
    ]
  },
  {
    title: 'Dinero y control',
    icon: 'account_balance_wallet',
    items: [
      'Caja y sesiones',
      'Tesorería, movimientos y pagos a proveedores',
      'Reportes'
    ]
  },
  {
    title: 'Integraciones',
    icon: 'hub',
    items: [
      'Mercado Pago',
      'ARCA / facturación (cuando el local está configurado)',
      'WhatsApp para cierre de pedidos en Starter'
    ]
  }
] as const;

export const agentsSection = {
  title: 'Pro + Agents: tu equipo digital, con reglas',
  lead: 'En Pro + Agents trabajás en modo chat (/ia) con agentes por rol: Encargado, Vendedor, Pedidos (si aplica), Jefe de cocina o Depósito, Compras y Contador. Las acciones respetan tu rol y permisos en DogoSoft.',
  bullets: [
    'Vista Clásica (menú tradicional) y Pro + Agents (chat + las mismas pantallas reales).',
    'Los agentes consultan datos reales; no inventan cifras.',
    'Cambios sensibles quedan en tarjetas para aprobar o confirmar — no se ejecutan solos.',
    'Cupo semanal de créditos de IA (reinicio los lunes). Sin cupo, el chat se pausa; la operación en vista Clásica sigue.',
    'Carga de compra con foto de factura, guía paso a paso y panel de aprobaciones pendientes.'
  ],
  trust: 'Vos seguís al mando. La IA propone; vos confirmás.'
} as const;

export const planComparisonRows: { feature: string; starter: string; proAgents: string }[] = [
  { feature: 'Carta / tienda online + QR', starter: 'Sí', proAgents: 'Sí' },
  { feature: 'Cierre pedido web', starter: 'WhatsApp', proAgents: 'Pedidos en sistema (según config)' },
  { feature: 'POS, stock, compras, tesorería', starter: 'No (gestión interna limitada)', proAgents: 'Sí' },
  { feature: 'Agentes IA en /ia', starter: 'No', proAgents: 'Sí' },
  { feature: 'Trial gratis', starter: '14 días', proAgents: '14 días' },
  {
    feature: 'Precio mensual (ARS)',
    starter: siteConfig.prices.starterLabel,
    proAgents: siteConfig.prices.proAgentsLabel
  }
];

export const commercialPlansTable: {
  plan: string;
  audience: string;
  includes: string;
  excludes: string;
}[] = [
  {
    plan: 'Starter',
    audience: 'Quien solo quiere presencia online',
    includes: 'Carta o tienda online con link y QR. En Starter el pedido cierra por WhatsApp.',
    excludes: 'POS/stock/compras operativos, agentes IA, Pro + Agents'
  },
  {
    plan: 'Pro + Agents',
    audience: 'Operación completa del local',
    includes:
      'Todo el sistema (ventas, stock, compras, precios, tesorería, reportes, integraciones según config) + modo Pro + Agents (/ia): chats por rol con herramientas sobre datos reales.',
    excludes: '—'
  },
  {
    plan: 'Enterprise',
    audience: 'Cadenas y franquicias',
    includes: 'Licencias por local, consolidado multisucursal, implementación y soporte a medida.',
    excludes: 'Precio fijo en landing (presupuesto por contacto)'
  }
];

export const landingFaqs = [
  {
    q: '¿Qué incluye la prueba gratis?',
    a: '14 días según el camino que elijas al crear el local: Pro + Agents (operación completa) o Starter (solo carta / tienda online).'
  },
  {
    q: '¿Starter tiene caja y stock?',
    a: 'No es el foco. Starter es carta o tienda con cierre del pedido por WhatsApp, sin POS ni agentes IA.'
  },
  {
    q: '¿La IA hace cambios sola?',
    a: 'No en temas sensibles. Propone acciones con tus datos reales y espera tu aprobación o confirmación.'
  },
  {
    q: '¿Hay plan para varias sucursales?',
    a: 'Sí, Enterprise. Pedí presupuesto multisucursal por WhatsApp; no hay checkout automático en la web.'
  },
  {
    q: '¿Cuánto cuesta?',
    a: `Starter ${siteConfig.prices.starterLabel}/mes y Pro + Agents ${siteConfig.prices.proAgentsLabel}/mes (ARS). Enterprise es presupuesto multisucursal. Los valores finales los ves en Suscripción al activar el plan.`
  }
];