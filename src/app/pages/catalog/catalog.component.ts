import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { VideoCardComponent } from '../../components/video-card/video-card.component';
import { Video } from '../../models/video.model';
import { AuthService } from '../../services/auth.service';
import { ReactionService } from '../../services/reaction.service';
import { VideoService } from '../../services/video.service';

@Component({
  selector: 'app-catalog',
  imports: [FormsModule, RouterLink, VideoCardComponent],
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.css'
})
export class CatalogComponent implements OnInit {
  videos: Video[] = [];
  categories: string[] = [];
  selectedCategory = 'Todas';
  searchTerm = '';
  isLoading = true;
  errorMessage = '';

  constructor(
    public readonly authService: AuthService,
    private readonly videoService: VideoService,
    private readonly reactionService: ReactionService
  ) {}

  ngOnInit(): void {
    this.loadVideos();
    this.loadCategories();
  }

  loadVideos(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.videoService.getVideos().subscribe({
      next: (videos) => {
        this.videos = videos;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'No se pudo cargar el catalogo. Intenta nuevamente en unos segundos.';
        this.isLoading = false;
      }
    });
  }

  loadCategories(): void {
    this.videoService.getCategories().subscribe({
      next: (categories) => {
        this.categories = categories;
      },
      error: () => {
        this.categories = [];
      }
    });
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
  }

  filteredVideos(): Video[] {
    const term = this.searchTerm.trim().toLowerCase();

    return this.videos.filter((video) => {
      const matchesCategory =
        this.selectedCategory === 'Todas' || video.categoria === this.selectedCategory;
      const matchesSearch =
        !term ||
        video.titulo.toLowerCase().includes(term) ||
        video.descripcion.toLowerCase().includes(term) ||
        video.categoria.toLowerCase().includes(term);

      return matchesCategory && matchesSearch;
    });
  }

  totalLikes(): number {
    return this.videos.reduce((total, video) => total + video.likes, 0);
  }

  likeVideo(video: Video): void {
    const carne = this.authService.getCarne();

    if (!carne) {
      return;
    }

    this.reactionService.likeVideo(video.id, { carne }).subscribe({
      next: () => this.loadVideos()
    });
  }
}
