import { Component, signal } from '@angular/core';
import { NavbarComponent } from "./navbar/navbar";
import { Footer } from './footer/footer';
import { RouterOutlet } from "@angular/router";
@Component({
  selector: 'app-root',
  imports: [NavbarComponent, Footer, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Humanizer');
}
