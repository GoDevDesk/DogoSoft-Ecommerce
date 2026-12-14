import { DOCUMENT } from '@angular/common';
import { Component, HostListener, inject } from '@angular/core';
import { landingFaqs, siteConfig, subscriptionPlans } from '../site.config';

type Theme = 'light' | 'dark';

interface FeatureTab {
  id: string;
  title: string;
  points: string[];
  shot: string;
  alt: string;
}

@Component({
  selector: 'app-landing',
  templateUrl: './landing.component.html'
})
export class LandingComponent {
  private readonly doc = inject(DOCUMENT);

  readonly site = siteConfig;
  readonly plans = subscriptionPlans;
  readonly faqs = landingFaqs;
  readonly year = new Date().getFullYear();

  menuOpen = false;
  openFaq = new Set<number>([0, 1]);
  theme: Theme = (this.doc.documentElement.getAttribute('data-theme') as Theme) || 'light';

  readonly steps = [
    { title: 'Vendés', text: 'En el punto de venta o en la tienda online, al público o a otros negocios.' },
    { title: 'Cobrás', text: 'Mercado Pago, transferencia u otros medios, sin comisión por pedido.' },
    { title: 'Queda registrado', text: 'Stock, clientes y caja se actualizan en el mismo sistema.' },
    { title: 'Si hay que prepararlo', text: 'Elaboración, cocina o reparto entran al mismo flujo, solo si tu negocio los usa.' }
  ];

  // Capturas reales de la app. Los tabs sin captura propia reutilizan la más cercana (ver TODO).
  readonly tabs: FeatureTab[] = [
    { id: 'pos', title: 'Punto de venta', shot: 'assets/media/app-pos.png', alt: 'Punto de venta de DogoSoft',
      points: ['Vendé en mostrador, salón o a otros negocios', 'Cobrá con varios medios de pago', 'En modo proveedor, el punto de venta es otro'] },
    { id: 'stock', title: 'Stock y compras', shot: 'assets/media/app-productos.png', alt: 'Productos y stock',
      points: ['Stock por producto con alertas', 'Cargá compras a tus proveedores', 'Si elaborás, las recetas descuentan los insumos'] },
    { id: 'caja', title: 'Caja y cuentas', shot: 'assets/media/app-cuentas.png', alt: 'Caja y cuentas',
      points: ['Apertura y cierre de caja', 'Efectivo, deudas y proveedores', 'El resultado del negocio, claro'] },
    { id: 'reportes', title: 'Reportes', shot: 'assets/media/app-reportes.png', alt: 'Reportes de ventas',
      points: ['Qué se vende y cuánto', 'Ventas por período y por producto', 'El día del negocio desde el celular'] },
    { id: 'precios', title: 'Listas de precios', shot: 'assets/media/app-productos.png', alt: 'Listas de precios',
      points: ['Un precio por canal: mostrador, reparto y tienda', 'Margen sobre costo o precio a mano', 'Cambiá precios en segundos'] },
    { id: 'equipo', title: 'Equipo y permisos', shot: 'assets/media/app-dashboard.png', alt: 'Panel del dueño',
      points: ['Dueño, administrador, cajero y preparación', 'Cada rol ve solo lo suyo', 'Permisos que ajustás vos'] },
    { id: 'cocina', title: 'Elaboración y cocina', shot: 'assets/media/cocina.jpg', alt: 'Pantalla de preparación',
      points: ['Para quien elabora o tiene cocina', 'Marcá en preparación y listo', 'Mostrador, reparto y tienda en un solo flujo'] },
    { id: 'delivery', title: 'Reparto', shot: 'assets/media/seguimiento-pedido.jpg', alt: 'Seguimiento de un pedido',
      points: ['Asigná cada pedido a quien lo lleva', 'Recargo de envío configurable', 'El cliente sigue el pedido en vivo'] }
  ];
  activeTab = this.tabs[0];

  // Fuentes: Pedix, datos de Lucas (17/10/2026). Fudo: https://fu.do/es-ar/precios/ (consultado 17/10/2026):
  // Plan Inicial $ 22.500, Avanzado $ 43.900 (stock y reportes), Pro $ 69.500 (listas de precios). Revisar periódicamente.
  readonly comparison: { f: string; us: string; pedix: string; fudo: string }[] = [
    { f: 'Tienda online', us: '✓', pedix: '✓', fudo: '✓' },
    { f: 'Punto de venta', us: '✓', pedix: '✕', fudo: '✓' },
    { f: 'Elaboración y cocina', us: '✓', pedix: '✕', fudo: '✓' },
    { f: 'Stock', us: '✓', pedix: '✕', fudo: '✓' },
    { f: 'Caja', us: '✓', pedix: '✕', fudo: '✓' },
    { f: 'Reparto', us: '✓', pedix: '✕', fudo: '✓' },
    { f: 'Sin comisión por pedido', us: '✓', pedix: '✓', fudo: '✓' },
    { f: 'Precio por mes', us: siteConfig.prices.proAgentsLabel, pedix: '$\u00a019.900', fudo: 'Desde $\u00a043.900*' }
  ];

  toggleTheme(): void {
    this.theme = this.theme === 'dark' ? 'light' : 'dark';
    this.doc.documentElement.setAttribute('data-theme', this.theme);
    try { localStorage.setItem('ds-theme', this.theme); } catch { /* sin storage */ }
  }

  toggleFaq(i: number): void {
    this.openFaq.has(i) ? this.openFaq.delete(i) : this.openFaq.add(i);
  }

  selectTab(i: number): void { this.activeTab = this.tabs[i]; }

  onTabKey(e: KeyboardEvent, i: number): void {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    const n = (i + d + this.tabs.length) % this.tabs.length;
    this.selectTab(n);
    (this.doc.getElementById('tab-' + this.tabs[n].id) as HTMLElement | null)?.focus();
  }

  @HostListener('document:keydown.escape') closeMenu(): void { this.menuOpen = false; }
}
