import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HumanizerService } from '../services/humanizer';
import { HomeComponent } from "../home/home";
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-humanizer',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    HomeComponent
],
  templateUrl: './humanizer.html',
  styleUrl: './humanizer.css'
})
export class HumanizerComponent {

  inputText = '';
  outputText = '';
  loading = false;

constructor(
  private service: HumanizerService,
  private cdr: ChangeDetectorRef
) {}
  

  get wordCount(): number {
    return this.inputText.trim()
      ? this.inputText.trim().split(/\s+/).length
      : 0;
  }

  get charCount(): number {
    return this.inputText.length;
  }

async humanize() {

  const originalText = this.inputText;

  this.loading = true;

  try {

    this.outputText = await this.service.humanize(originalText);
    this.cdr.detectChanges();

  } catch (error) {

    console.error('Humanizer Error:', error);

  } finally {

    this.loading = false;
    this.cdr.detectChanges();


  }

}
  copyText() {

    if (!this.outputText) {
      alert('No text to copy.');
      return;
    }

    navigator.clipboard.writeText(this.outputText);
    alert('Copied Successfully');

  }

}