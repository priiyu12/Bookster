import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [CommonModule,RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  books = [
    { 
        title: 'Attitude is Everything', 
        author: 'Jeff Keller', 
        imageUrl: 'https://m.media-amazon.com/images/I/61go3pwTLYL.jpg' ,
    },
    { 
        title: 'Ugly Love', 
        author: 'Colleen Hoover', 
        imageUrl: 'https://images-na.ssl-images-amazon.com/images/I/51kClvLG4wL.jpg',
    },
    { 
        title: 'Twisted Lies', 
        author: 'Ana Huang', 
        imageUrl: 'https://m.media-amazon.com/images/I/71jYp3aIf9L.jpg' ,
    },
    { 
        title: 'The Silent Patient', 
        author: 'Alex Michaelides', 
        imageUrl: 'https://rukminim2.flixcart.com/image/850/1000/xif0q/book/z/q/s/the-silent-patient-original-imah55kyjhzhaxac.jpeg?q=90&crop=false' ,
            },
    { 
        title: 'Verity', 
        author: 'Colleen Hoover', 
        imageUrl: 'https://m.media-amazon.com/images/I/91868k2+gUL.jpg',
        },
    { 
        title: 'The 48 Laws of Power', 
        author: 'Robert Greene', 
        imageUrl: 'https://m.media-amazon.com/images/I/61F-bq53kOL.jpg' ,
            },
    { 
        title: 'Rich Dad Poor Dad', 
        author: 'Robert Kiyosaki', 
        imageUrl: 'https://m.media-amazon.com/images/I/81bsw6fnUiL.jpg' ,
            },
    { 
        title: 'Atomic Habits', 
        author: 'James Clear', 
        imageUrl: 'https://m.media-amazon.com/images/I/91bYsX41DVL.jpg' ,
        },
    { 
      title: "The Alchemist",
      author: "Paulo Coelho",
      imageUrl: "https://m.media-amazon.com/images/I/71aFt4+OTOL.jpg",
     
        },
    { 
        title: 'Ikigai', 
        author: 'Héctor García & Francesc Miralles', 
        imageUrl: 'https://m.media-amazon.com/images/I/81l3rZK4lnL.jpg' ,
      }
      ];

  constructor(private router: Router) {}

  viewDetails(book: any) {
    this.router.navigate(['/book', book.title]);
  }
}
