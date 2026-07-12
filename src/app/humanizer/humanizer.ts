import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HumanizerService } from '../services/humanizer';
import { HomeComponent } from "../home/home";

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

constructor(private service: HumanizerService) {
  this.service.listModels();
}

  

  get wordCount(): number {
    return this.inputText.trim()
      ? this.inputText.trim().split(/\s+/).length
      : 0;
  }

  get charCount(): number {
    return this.inputText.length;
  }

  async humanize() {

    if (!this.inputText.trim()) {
      alert('Please enter some text.');
      return;
    }

    this.loading = true;

    try {

      this.outputText = await this.service.humanize(this.inputText);

    } catch (error) {

      console.error('Humanizer Error:', error);
      alert('Something went wrong while humanizing the text.');

    } finally {

      this.loading = false;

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