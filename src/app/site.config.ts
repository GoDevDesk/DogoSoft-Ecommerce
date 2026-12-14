/**
 * Configuración y textos de la landing de DogoSoft FastFood.
 * Precios: fuente única para tarjetas, comparativa y textos. Si cambian,
 * actualizar también el JSON-LD de src/index.html.
 */
export const siteConfig = {
  name: 'DogoSoft FastFood',
  brand: 'DogoSoft',
  product: 'FastFood',
  email: 'contacto@dogosoft.com',
  /** URL para crear el local / iniciar la prueba (app actual). */
  signupUrl: 'https://www.dogosoft.app/registro',
  loginUrl: 'https://www.dogosoft.app/login',
  /** TODO: reemplazar por una carta pública de ejemplo cuando exista. */
  demoCartaUrl: '',
  whatsappUrl:
    'https://wa.me/5491121566878?text=' +
    encodeURIComponent('Hola, quiero saber más de DogoSoft'),
  whatsappLabel: '11 2156-6878',
  /** WhatsApp de ventas con el mensaje del plan Enterprise (no tiene alta online). */
  enterpriseWhatsappUrl:
    'https://wa.me/5491121566878?text=' +
    encodeURIComponent('Hola, quiero un presupuesto del plan Enterprise'),
  /** TODO: usuario de Instagram pendiente. */
  instagramUrl: '',
  trialLabel: '1 mes',
  prices: {
    starter: 14900,
    starterLabel: '$ 14.900',
    proAgents: 68900,
    proAgentsLabel: '$ 68.900'
  }
} as const;

export interface Plan {
  id: 'starter' | 'pro' | 'enterprise';
  name: string;
  tag?: string;
  price: string | null;
  /** Plan sin alta online: el botón abre este link de contacto. */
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
    blurb: 'Tu tienda online, pedidos por WhatsApp.',
    features: ['Tienda con QR y link', 'Tus colores y tu logo', 'Sin comisión por pedido'],
    cta: 'Empezar con Starter',
    highlighted: false,
    available: true
  },
  {
    id: 'pro',
    name: 'Pro + Agents',
    tag: '1 mes gratis',
    price: siteConfig.prices.proAgentsLabel,
    blurb: 'La gestión del negocio, el punto de venta, la tienda y los agentes. Elaboración, cocina y reparto si los usás.',
    features: [
      'Punto de venta y tienda online',
      'Stock, caja y reportes',
      'Agentes incluidos',
      'Modo proveedor, en la misma suscripción',
      'Sin comisión por pedido'
    ],
    cta: 'Probar 1 mes gratis',
    highlighted: true,
    available: true
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: null,
    blurb: 'Para cadenas y franquicias. No tiene un precio publicado: escribinos y te armamos un presupuesto.',
    features: ['Todo lo de Pro + Agents en cada local', 'Datos de todas las sucursales juntos', 'Sin comisión por pedido'],
    cta: 'Pedir presupuesto',
    contactUrl: siteConfig.enterpriseWhatsappUrl,
    highlighted: false,
    available: true
  }
];

export const landingFaqs = [
  { q: '¿Tengo que instalar algo?', a: 'No. Entrás desde el navegador en la compu, la tablet o el celular.' },
  { q: '¿Cómo funciona el mes gratis?', a: 'Al crear tu local probás Pro + Agents durante 1 mes.' },
  { q: '¿Qué planes hay?', a: 'Starter a $ 14.900 por mes, o Pro + Agents a $ 68.900 por mes. Enterprise no tiene precio de lista: se arma un presupuesto.' },
  { q: '¿Me cobran comisión por cada pedido?', a: 'No. Pagás el plan por mes y lo que vendés por la tienda es tuyo.' },
  { q: '¿Cómo me pagan los clientes de la tienda?', a: 'Con Mercado Pago o por transferencia, desde la misma tienda o carta.' },
  { q: '¿Sirve si no vendo comida?', a: 'Sí. Es un sistema de gestión para comercios y para quienes elaboran y venden. El punto de venta, el stock, la caja y la tienda online sirven para vender productos. Cocina y reparto se usan solo si tu negocio los necesita.' },
  { q: '¿Sirve para un kiosco?', a: 'Sí. El tipo de comercio se elige aparte de a quién le vendés. Un kiosco o un comercio de productos tiene códigos de barra, stock, fiado y precios por lista.' },
  { q: '¿Vendo a otros negocios, me sirve?', a: 'Sí. El modo proveedor es para quien elabora o abastece a otros comercios. No es otra licencia: es una configuración del mismo sistema. Tiene un punto de venta distinto, registro de clientes y funciones de proveedor.' },
  { q: '¿Se conecta con Rappi o PedidosYa?', a: 'Todavía no. Hoy tus clientes piden directo en tu carta, sin comisión.' },
  { q: '¿Hace factura electrónica (AFIP)?', a: 'Todavía no está incluida. Está entre lo próximo que viene.' },
  {
    q: '¿Tengo varias sucursales, me sirve?',
    a: 'Sí, con Enterprise. No tiene un precio publicado: escribinos por WhatsApp y te armamos un presupuesto para tus sucursales.'
  }
];
