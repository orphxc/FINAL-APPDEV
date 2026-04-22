import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TimerComponent } from './components/timer.component';
import { SpotifyPlayerComponent } from './components/spotify-player.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, TimerComponent, SpotifyPlayerComponent],
  templateUrl: './app.component.html'
})
export class AppComponent {}