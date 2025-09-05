import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-contact',
  imports: [CommonModule,RouterLink],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  developers = [
    {
      name: 'John Doe',
      email: 'john.doe@bookster.com',
      mobile: '+123 456 7890',
      imageUrl: 'https://via.placeholder.com/150'
    },
    {
      name: 'Jane Smith',
      email: 'jane.smith@bookster.com',
      mobile: '+123 456 7891',
      imageUrl: 'https://via.placeholder.com/150'
    },
    {
      name: 'Alice Johnson',
      email: 'alice.johnson@bookster.com',
      mobile: '+123 456 7892',
      imageUrl: 'https://via.placeholder.com/150'
    },
    {
      name: 'Bob Brown',
      email: 'bob.brown@bookster.com',
      mobile: '+123 456 7893',
      imageUrl: 'https://via.placeholder.com/150'
    }
  ];
}
