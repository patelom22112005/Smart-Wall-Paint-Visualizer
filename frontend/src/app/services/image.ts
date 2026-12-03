import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ImageService {
  private roomImage: string | null = null;

  setImage(imageData: string) {
    this.roomImage = imageData;
  }

  getImage(): string | null {
    return this.roomImage;
  }
}