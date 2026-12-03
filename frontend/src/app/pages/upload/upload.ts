import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-upload',
  imports: [CommonModule],
  templateUrl: './upload.html',
  styleUrl: './upload.scss'
})
export class Upload {
  previewUrl: string | null = null;
  errorMessage: string = '';

  constructor(private router: Router, private cdr: ChangeDetectorRef) {}

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (!file) return;

    if (!['image/jpeg', 'image/jpg', 'image/png'].includes(file.type)) {
      this.errorMessage = 'Please select a valid JPG, JPEG, or PNG image.';
      return;
    }

    this.errorMessage = '';
    const reader = new FileReader();

    reader.onload = (e: any) => {
      const img = new Image();
      img.onload = () => {
        // Image ne resize/compress kariye jethi localStorage full na thay
        const canvas = document.createElement('canvas');
        const maxWidth = 1000;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;

        canvas.width = img.width * scale;
        canvas.height = img.height * scale;

        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);

        this.previewUrl = canvas.toDataURL('image/jpeg', 0.8);
        this.cdr.detectChanges(); // Screen par tarat preview dekhadva mate
      };
      img.src = e.target.result;
    };

    reader.readAsDataURL(file);
  }

  removeImage(): void {
    this.previewUrl = null;
    this.errorMessage = '';
  }

  continueToSelection(): void {
    if (this.previewUrl) {
      try {
        localStorage.setItem('roomImage', this.previewUrl);
        this.router.navigate(['/visualizer']);
      } catch (err) {
        this.errorMessage = 'Image size ghani moti che, thodo nano photo try karo.';
      }
    }
  }
}