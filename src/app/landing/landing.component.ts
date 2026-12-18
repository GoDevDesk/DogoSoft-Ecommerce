import { DOCUMENT } from '@angular/common';
import { Component, HostListener, inject } from '@angular/core';
import {
  agentsSection,
  commercialPlansTable,
  landingFaqs,
  landingModuleGroups,
  landingRubros,
  planComparisonRows,
  siteConfig,
  subscriptionPlans,
  trialPaths
} from '../site.config';

type Theme = 'light' | 'dark';

@Component({
  selector: 'app-landing',
  templateUrl: './landing.component.html'
})
export class LandingComponent {
  private readonly doc = inject(DOCUMENT);

  readonly site = siteConfig;
  readonly plans = subscriptionPlans;
  readonly faqs = landingFaqs;
  readonly trialPaths = trialPaths;
  readonly rubros = landingRubros;
  readonly moduleGroups = landingModuleGroups;
  readonly agents = agentsSection;
  readonly planComparison = planComparisonRows;
  readonly commercialTable = commercialPlansTable;
  readonly year = new Date().getFullYear();

  menuOpen = false;
  openFaq = new Set<number>([0]);
  theme: Theme = (this.doc.documentElement.getAttribute('data-theme') as Theme) || 'light';

  toggleTheme(): void {
    this.theme = this.theme === 'dark' ? 'light' : 'dark';
    this.doc.documentElement.setAttribute('data-theme', this.theme);
    try {
      localStorage.setItem('ds-theme', this.theme);
    } catch {
      /* sin storage */
    }
  }

  toggleFaq(i: number): void {
    this.openFaq.has(i) ? this.openFaq.delete(i) : this.openFaq.add(i);
  }

  @HostListener('document:keydown.escape')
  closeMenu(): void {
    this.menuOpen = false;
  }
}