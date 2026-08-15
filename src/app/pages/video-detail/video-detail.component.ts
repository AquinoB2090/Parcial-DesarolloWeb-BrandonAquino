import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Comentario } from '../../models/comment.model';
import { Video } from '../../models/video.model';
import { AuthService } from '../../services/auth.service';
import { ReactionService } from '../../services/reaction.service';
import { VideoService } from '../../services/video.service';

@Component({
  selector: 'app-video-detail',
  imports: [RouterLink],
  templateUrl: './video-detail.component.html',
  styleUrl: './video-detail.component.css'
})
export class VideoDetailComponent implements OnInit {
  video: Video | null = null;
  isLoading = true;
  errorMessage = '';

  constructor(
    private readonly route: ActivatedRoute,
    public readonly authService: AuthService,
    private readonly videoService: VideoService,
    private readonly reactionService: ReactionService
  ) {}

  ngOnInit(): void {
    this.loadVideo();
  }

  loadVideo(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.videoService.getVideoById(id).subscribe({
      next: (video) => {
        this.video = video;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'No se pudo cargar el video solicitado.';
        this.isLoading = false;
      }
    });
  }

  isLiked(): boolean {
    const carne = this.authService.getCarne();
    return !!carne && !!this.video?.usuariosLikes.includes(carne);
  }

  likeVideo(): void {
    const carne = this.authService.getCarne();

    if (!carne || !this.video) {
      return;
    }

    this.reactionService.likeVideo(this.video.id, { carne }).subscribe({
      next: () => this.loadVideo()
    });
  }

  flattenComments(comments: Comentario[]): Comentario[] {
    return comments.flatMap((comment) => [comment, ...this.flattenComments(comment.respuestas ?? [])]);
  }
}
