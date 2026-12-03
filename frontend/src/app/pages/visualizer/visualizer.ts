import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-visualizer',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './visualizer.html',
  styleUrl: './visualizer.scss'
})
export class Visualizer implements OnInit {
  @ViewChild('paintCanvas', { static: false }) canvasRef!: ElementRef<HTMLCanvasElement>;

  imageSrc: string | null = null;
  imgObj = new Image();

  points: { x: number; y: number }[] = [];
  isPolygonClosed = false;

  selectedColor = '#3b82f6';
  opacity = 0.65;
  showOriginal = false;

  paintColors = [
    { name: 'Ocean Breeze Blue', hex: '#3b82f6' },
    { name: 'Sage Forest Green', hex: '#2e7d52' },
    { name: 'Warm Terracotta', hex: '#c85a32' },
    { name: 'Royal Mustard', hex: '#d99b26' },
    { name: 'Soft Lavender', hex: '#8b5cf6' },
    { name: 'Classic Ivory', hex: '#f3e9d2' },
    { name: 'Charcoal Slate', hex: '#374151' },
    { name: 'Blush Rose', hex: '#e11d48' }
  ];

  constructor(private router: Router, private http: HttpClient) {}

  ngOnInit(): void {
    if (typeof window !== 'undefined') {
      this.imageSrc = localStorage.getItem('roomImage');

      if (!this.imageSrc) {
        this.router.navigate(['/upload']);
        return;
      }

      this.imgObj.src = this.imageSrc;
      this.imgObj.onload = () => {
        this.drawCanvas();
      };
    }
  }

  onCanvasClick(event: MouseEvent): void {
    if (this.isPolygonClosed || this.showOriginal) return;

    const canvas = this.canvasRef.nativeElement;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    const x = (event.clientX - rect.left) * scaleX;
    const y = (event.clientY - rect.top) * scaleY;

    this.points.push({ x, y });
    this.drawCanvas();
  }

  completeSelection(): void {
    if (this.points.length >= 3) {
      this.isPolygonClosed = true;
      this.drawCanvas();
    } else {
      alert('Wall select karva mate ochama ocha 3 corners par click karo.');
    }
  }

  resetSelection(): void {
    this.points = [];
    this.isPolygonClosed = false;
    this.showOriginal = false;
    this.drawCanvas();
  }

  selectColor(hex: string): void {
    this.selectedColor = hex;
    this.drawCanvas();
  }

  drawCanvas(): void {
    if (!this.canvasRef) return;
    const canvas = this.canvasRef.nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = this.imgObj.width;
    canvas.height = this.imgObj.height;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(this.imgObj, 0, 0);

    if (this.showOriginal || this.points.length === 0) return;

    if (this.isPolygonClosed) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(this.points[0].x, this.points[0].y);
      for (let i = 1; i < this.points.length; i++) {
        ctx.lineTo(this.points[i].x, this.points[i].y);
      }
      ctx.closePath();
      ctx.clip();

      ctx.globalCompositeOperation = 'multiply';
      ctx.globalAlpha = this.opacity;
      ctx.fillStyle = this.selectedColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.restore();
    } else {
      ctx.save();
      ctx.strokeStyle = '#00ff88';
      ctx.lineWidth = Math.max(2, canvas.width / 300);
      ctx.beginPath();
      ctx.moveTo(this.points[0].x, this.points[0].y);
      for (let i = 1; i < this.points.length; i++) {
        ctx.lineTo(this.points[i].x, this.points[i].y);
      }
      ctx.stroke();

      ctx.fillStyle = '#ff3b30';
      for (const pt of this.points) {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, Math.max(5, canvas.width / 150), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  saveDesign(): void {
    const canvas = this.canvasRef.nativeElement;
    const imageData = canvas.toDataURL('image/jpeg', 0.7);
    const user = JSON.parse(localStorage.getItem('currentUser') || '{"email":"guest@smartpaint.com"}');

    this.http.post('https://smart-wall-paint-visualizer-iy84.onrender.com/api/projects', {
      userEmail: user.email,
      paintedImage: imageData,
      selectedColor: this.selectedColor,
      opacity: this.opacity
    }).subscribe({
      next: () => {
        alert('Design saved to MongoDB Cloud Database!');
      },
      error: () => {
        alert('Error saving design. Check if backend server is running.');
      }
    });
  }

  downloadImage(): void {
    const canvas = this.canvasRef.nativeElement;
    const link = document.createElement('a');
    link.download = 'smart-wall-paint-design.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  }
}