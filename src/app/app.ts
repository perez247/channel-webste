import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { LandingPage } from './components/landing-page/landing-page';
import { Services } from './components/services/services';
import { AboutUs } from './components/about-us/about-us';
import { OurTeam } from './components/our-team/our-team';
import { ContactUs } from './components/contact-us/contact-us';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [Header, LandingPage, Services, AboutUs, OurTeam, ContactUs, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('clinic');
}
