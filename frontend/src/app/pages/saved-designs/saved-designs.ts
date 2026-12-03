import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-saved-designs',
  imports: [CommonModule, RouterLink],
  templateUrl: './saved-designs.html',
  styleUrl: './saved-designs.scss'
})
export class SavedDesigns implements OnInit {
  designs: any[] = [];

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    if (typeof window !== 'undefined') {
      const user = JSON.parse(localStorage.getItem('currentUser') || '{"email":"guest@smartpaint.com"}');
      this.http.get<any[]>(`https://smart-wall-paint-visualizer-iy84.onrender.com/api/projects/${user.email}`).subscribe({
        next: (data) => {
          this.designs = data.map(d => ({
            id: d._id,
            image: d.paintedImage,
            color: d.selectedColor,
            date: new Date(d.createdAt).toLocaleDateString()
          }));
          this.cdr.detectChanges();
        }
      });
    }
  }

  deleteDesign(index: number): void {
    const item = this.designs[index];
    this.http.delete(`https://smart-wall-paint-visualizer-iy84.onrender.com/api/projects/${item.id}`).subscribe(() => {
      this.designs.splice(index, 1);
      this.cdr.detectChanges();
    });
  }

  downloadDesign(imageData: string, index: number): void {
    const link = document.createElement('a');
    link.download = `saved-room-design-${index + 1}.png`;
    link.href = imageData;
    link.click();
  }
}