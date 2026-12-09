import { Component, CUSTOM_ELEMENTS_SCHEMA, ElementRef, AfterViewInit, OnDestroy, ViewChildren, QueryList } from '@angular/core';
import { CommonModule } from '@angular/common';

// ─────────────────────────────────────────────────────────────
// GALLERY ITEM
// thumb → image shown in the grid
// link  → if present, item is clickable and shows a play icon
// ─────────────────────────────────────────────────────────────
export interface GalleryItem {
  thumb: string;
  heading?: string;
  link?: string;
  alt: string;
}

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class Portfolio implements AfterViewInit, OnDestroy {

  @ViewChildren('galleryItem') galleryItems!: QueryList<ElementRef<HTMLElement>>;
  private observer?: IntersectionObserver;

  openLink(url?: string): void {
    if (!url) return;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  // ─────────────────────────────────────────────────────────────
  // PORTFOLIO DATA  ← edit here to update slides
  // Reels items carry a link and get the play-icon overlay.
  // Social items have no link — plain static images.
  // ─────────────────────────────────────────────────────────────

  private reels: GalleryItem[] = [
    { thumb: '/tn/drifto.webp', heading: 'Drifto Media',    link: 'https://www.instagram.com/reel/DVBnZAcjMoD/?igsh=MWh3cjJ3dGxvbnpnZg==', alt: 'Drifto Signature' },
    { thumb: '/tn/tfl.webp',    heading: 'Real Estate',     link: 'https://www.instagram.com/reel/DKH4Gx1tQGC/?igsh=YnBuYXd3a3U0OXUz', alt: 'Real Estate' },
    { thumb: '/tn/tts.webp',    heading: 'Ambience Stories', link: 'https://www.instagram.com/reel/DRXcA3tiDLp/?igsh=bXpoMTk1MHZod3Vp', alt: 'Ambience Stories' },
    { thumb: '/tn/do.webp',     heading: 'F&B',             link: 'https://www.instagram.com/reel/DUyI5VtiB4O/?igsh=MXI3bWk0eHI3azZrYg==', alt: 'FNB' },
    { thumb: '/tn/sushima.webp', heading: 'BRAND STORY',    link: 'https://www.instagram.com/reel/DSXhv_8jH9Z/?igsh=MWVrcTR4dzNoZHdsaA==', alt: 'BRAND STORY' },
    { thumb: '/tn/osd.webp',    heading: 'F&B',             link: 'https://www.instagram.com/reel/DUtERPADf1N/?igsh=cWE3aGgzZG9zcGhi', alt: 'FNB' },
    { thumb: '/tn/tbk.webp',    heading: 'INTERVIEW SERIES', link: 'https://www.instagram.com/reel/DQrh3etjBVP/?igsh=Ym5pd3JoN2czeXhu', alt: 'INTERVIEW SERIES' },
    { thumb: '/tn/pph1.jpeg',   heading: 'INTERVIEW SERIES', link: 'https://www.instagram.com/reel/DQrh3etjBVP/?igsh=Ym5pd3JoN2czeXhu', alt: 'INTERVIEW SERIES' },
    { thumb: '/tn/pph2.jpeg',   heading: 'F&B',             link: 'https://www.instagram.com/reel/DX4St3AMCXJ/?igsh=MWI2cDJ3ZmZrYzlvMQ==', alt: 'PPH' },
    { thumb: '/tn/pph2.jpeg',   heading: 'F&B',             link: 'https://www.instagram.com/reel/DXw-geAuizB/?igsh=MWNrNHJuMGh3aGJ1eA==', alt: 'PPH' },
  ];

  private social: GalleryItem[] = [
    { thumb: 'graphics/1.webp', alt: '' },
    { thumb: 'graphics/2.webp', alt: '' },
    { thumb: 'graphics/3.webp', alt: '' },
    { thumb: 'graphics/4.webp', alt: '' },
    { thumb: 'graphics/5.webp', alt: '' },
    { thumb: 'graphics/6.webp', alt: '' },
    { thumb: 'graphics/7.webp', alt: '' },
    { thumb: 'graphics/8.webp', alt: '' },
  ];

  // Interleaved reels + social, then split round-robin into 3 columns
  columns: GalleryItem[][] = this.buildColumns(3);

  private buildColumns(columnCount: number): GalleryItem[][] {
    const merged: GalleryItem[] = [];
    const max = Math.max(this.reels.length, this.social.length);
    for (let i = 0; i < max; i++) {
      if (this.reels[i]) merged.push(this.reels[i]);
      if (this.social[i]) merged.push(this.social[i]);
    }

    const columns: GalleryItem[][] = Array.from({ length: columnCount }, () => []);
    merged.forEach((item, index) => columns[index % columnCount].push(item));
    return columns;
  }

  ngAfterViewInit(): void {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('portfolio__item--visible');
            this.observer?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    this.galleryItems.forEach((el) => this.observer?.observe(el.nativeElement));
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
