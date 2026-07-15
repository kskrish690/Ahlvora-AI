import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class HumanizerService {

  constructor() {}

  async humanize(text: string): Promise<string> {

    const response = await fetch('/.netlify/functions/humanize', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ text })
    });

    if (!response.ok) {
      throw new Error('Failed to humanize text');
    }

    const data = await response.json();

    return data.result;
  }

}