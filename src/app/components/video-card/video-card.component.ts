import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Video } from '../../models/video.model';

@Component({
  selector: 'app-video-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './video-card.component.html',
  styleUrl: './video-card.component.css'
})
export class VideoCardComponent {
  @Input({ required: true }) video!: Video;
  @Input() currentCarne: string | null = null;
  @Output() liked = new EventEmitter<void>();

  isLiked(): boolean {
    return !!this.currentCarne && this.video.usuariosLikes.includes(this.currentCarne);
  }

  onLike(event: MouseEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.liked.emit();
  }
}
