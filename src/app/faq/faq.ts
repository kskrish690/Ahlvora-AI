import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({

  selector:'app-faq',

  standalone:true,

  imports:[
    CommonModule,
    FormsModule
  ],

  templateUrl:'./faq.html',

  styleUrl:'./faq.css'

})


export class FaqComponent {


  openIndex:number = -1;


  searchText:string = '';



  faqs = [


    {
      question:'What is Ahlvora AI?',
      answer:
      'Ahlvora AI converts AI-generated text into natural, readable and human-like content.'
    },


    {
      question:'How does Ahlvora AI work?',
      answer:
      'It uses Google Gemini AI models to analyze text structure, improve tone and create smoother writing.'
    },


    {
      question:'Is Ahlvora AI only for students?',
      answer:
      'No. It can help students, developers, marketers, writers and professionals improve their content.'
    },


    {
      question:'Does Ahlvora AI guarantee bypassing AI detectors?',
      answer:
      'No. The goal is to improve writing quality, readability and natural communication.'
    },


    {
      question:'Which technologies are used to build Ahlvora AI?',
      answer:
      'The project is built using Angular, TypeScript and Google Gemini AI integration.'
    },


    {
      question:'Who created Humanizer AI?',
      answer:
      'Ahlvora AI was created by Krishpreet Singh Ahluwalia as an AI and web development project.'
    }


  ];





  toggleFaq(index:number){

    if(this.openIndex === index){

      this.openIndex = -1;

    }

    else{

      this.openIndex = index;

    }

  }




  filteredFaqs(){


    return this.faqs.filter(faq =>

      faq.question
      .toLowerCase()
      .includes(
        this.searchText.toLowerCase()
      )

    );


  }



}