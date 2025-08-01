import { Component, OnInit, ElementRef, ViewChild, AfterViewInit, OnDestroy } from '@angular/core';
import { ProductService, Product } from '../services/product.service';
import { LaptopsService } from '../services/laptops.service';

interface Banner {
  image: string;
  alt: string;
}

@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.css']
})
export class MainComponent implements OnInit, AfterViewInit, OnDestroy {
  electronics: Product[] = [];
  laptops: any[] = [];
  currentSlide = 0;
  private interval: any;
  private isDown = false;
  private startX = 0;
  private scrollLeft = 0;

  @ViewChild('recommendedTrack') recommendedTrack!: ElementRef<HTMLElement>;

  banners: Banner[] = [
    {
      image: 'https://alta.ge/_next/image?url=https%3A%2F%2Fimgstore.alta.ge%2Fimages%2F90e59dce-e4a4-4ffc-8f11-ec6d43e491eabd0d3d17-4d20-4a14-b02f-578237ef6863.png&w=1280&q=100',
      alt: 'Banner 1'
    },
    {
      image: 'https://alta.ge/_next/image?url=https%3A%2F%2Fimgstore.alta.ge%2Fimages%2F4f2d7af4-0c7f-48ad-b564-7cc30002e9f37131c2c2-e66d-4b4f-8c4c-fbaef0455d6c.jpeg&w=1280&q=100',
      alt: 'Banner 2'
    },
    {
      image: 'https://alta.ge/_next/image?url=https%3A%2F%2Fimgstore.alta.ge%2Fimages%2F60e49331-aba4-49a5-81d2-4eb5ef2f2634757ea3f5-4822-4638-92ac-df66a6963811.jpeg&w=1280&q=100',
      alt: 'Banner 3'
    },
    {
      image: 'https://alta.ge/_next/image?url=https%3A%2F%2Fimgstore.alta.ge%2Fimages%2Ffd0b0481-a43d-4b93-996d-af1152e7ce82df059074-c649-4b91-81f6-1f95861a19a2.png&w=1280&q=100',
      alt: 'Banner 4'
    }
  ];

  constructor(
    private productService: ProductService,
    private laptopsService: LaptopsService
  ) {}

  ngOnInit(): void {
    this.loadElectronics();
    this.loadLaptops();
    this.startAutoPlay();
  }

  ngAfterViewInit(): void {
    this.setupCarouselScroll();
  }

  ngOnDestroy(): void {
    if (this.interval) {
      clearInterval(this.interval);
    }
    this.cleanupCarouselEvents();
  }

  private setupCarouselScroll(): void {
    const track = this.recommendedTrack.nativeElement;

    // Mouse events
    track.addEventListener('mousedown', this.handleMouseDown);
    track.addEventListener('mouseleave', this.handleMouseLeave);
    track.addEventListener('mouseup', this.handleMouseUp);
    track.addEventListener('mousemove', this.handleMouseMove);

    // Touch events
    track.addEventListener('touchstart', this.handleTouchStart);
    track.addEventListener('touchend', this.handleTouchEnd);
    track.addEventListener('touchmove', this.handleTouchMove);
  }

  private cleanupCarouselEvents(): void {
    const track = this.recommendedTrack?.nativeElement;
    if (track) {
      track.removeEventListener('mousedown', this.handleMouseDown);
      track.removeEventListener('mouseleave', this.handleMouseLeave);
      track.removeEventListener('mouseup', this.handleMouseUp);
      track.removeEventListener('mousemove', this.handleMouseMove);
      track.removeEventListener('touchstart', this.handleTouchStart);
      track.removeEventListener('touchend', this.handleTouchEnd);
      track.removeEventListener('touchmove', this.handleTouchMove);
    }
  }

  private handleMouseDown = (e: MouseEvent): void => {
    const track = this.recommendedTrack.nativeElement;
    this.isDown = true;
    this.startX = e.pageX - track.offsetLeft;
    this.scrollLeft = track.scrollLeft;
    track.style.cursor = 'grabbing';
    track.style.userSelect = 'none';
  };

  private handleMouseLeave = (): void => {
    this.isDown = false;
    this.recommendedTrack.nativeElement.style.cursor = 'grab';
  };

  private handleMouseUp = (): void => {
    this.isDown = false;
    this.recommendedTrack.nativeElement.style.cursor = 'grab';
  };

  private handleMouseMove = (e: MouseEvent): void => {
    if (!this.isDown) return;
    e.preventDefault();
    const track = this.recommendedTrack.nativeElement;
    const x = e.pageX - track.offsetLeft;
    const walk = (x - this.startX) * 2;
    track.scrollLeft = this.scrollLeft - walk;
  };

  private handleTouchStart = (e: TouchEvent): void => {
    const track = this.recommendedTrack.nativeElement;
    this.isDown = true;
    this.startX = e.touches[0].pageX - track.offsetLeft;
    this.scrollLeft = track.scrollLeft;
  };

  private handleTouchEnd = (): void => {
    this.isDown = false;
  };

  private handleTouchMove = (e: TouchEvent): void => {
    if (!this.isDown) return;
    e.preventDefault();
    const track = this.recommendedTrack.nativeElement;
    const x = e.touches[0].pageX - track.offsetLeft;
    const walk = (x - this.startX) * 2;
    track.scrollLeft = this.scrollLeft - walk;
  };

  scrollRecommended(direction: number): void {
    const track = this.recommendedTrack.nativeElement;
    const cardWidth = 220; // Should match your CSS card width
    const gap = 20; // Should match your CSS gap
    track.scrollBy({
      left: direction * (cardWidth + gap),
      behavior: 'smooth'
    });
  }

  startAutoPlay(): void {
    this.interval = setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  nextSlide(): void {
    this.currentSlide = (this.currentSlide + 1) % this.banners.length;
  }

  prevSlide(): void {
    this.currentSlide = (this.currentSlide - 1 + this.banners.length) % this.banners.length;
  }

  goToSlide(index: number): void {
    this.currentSlide = index;
    // Reset autoplay when manually changing slides
    clearInterval(this.interval);
    this.startAutoPlay();
  }

  private loadElectronics(): void {
    this.productService.getElectronics().subscribe({
      next: (data) => this.electronics = data,
      error: (err) => console.error('Error loading electronics:', err)
    });
  }

  private loadLaptops(): void {
    this.laptopsService.getLaptops().subscribe({
      next: (res) => {
        this.laptops = res.products;
        console.log('Laptops loaded:', this.laptops);
      },
      error: (err) => console.error('Error loading laptops:', err)
    });
  }
}