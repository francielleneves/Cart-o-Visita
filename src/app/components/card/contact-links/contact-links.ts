import { Component } from '@angular/core';


@Component({
  selector: 'app-contact-links',
  imports: [],
  templateUrl: './contact-links.html',
  styleUrl: './contact-links.css',
})
export class ContactLinks {
  linkedInUrl: string = 'https://www.linkedin.com/in/franciele-neves-0b91a7206/';
  gitHubUrl: string = 'https://github.com/francielleneves';
  email:string = 'franciele23@gmail.com';
}
