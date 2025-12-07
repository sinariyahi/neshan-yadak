import { CommonModule } from '@angular/common';
import { Component, ElementRef, signal, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Carousel } from 'bootstrap';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

  @ViewChild('mainSlider', { static: true }) mainSlider!: ElementRef;
  carouselInstance!: Carousel;

  ngAfterViewInit(): void {
    this.carouselInstance = new Carousel(this.mainSlider.nativeElement, {
      interval: 3000,   
      ride: 'carousel', 
      pause: 'hover',   
      wrap: true        
    });
  }

  nextSlide() {
    this.carouselInstance.next();
  }

  prevSlide() {
    this.carouselInstance.prev();
  }
}


