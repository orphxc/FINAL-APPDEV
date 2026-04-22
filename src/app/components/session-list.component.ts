import { Component, OnInit } from '@angular/core';
import { SessionService } from '../services/session.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-session-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>📋 Study Sessions</h2>

    <div *ngFor="let s of sessions">
      <p>
        <strong>{{ s.subject }}</strong> - {{ s.duration }} mins
        <button (click)="delete(s._id!)">Delete</button>
      </p>
    </div>
  `
})
export class SessionListComponent implements OnInit {

  sessions: any[] = [];

  constructor(private service: SessionService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.service.getSessions().subscribe(data => {
      this.sessions = data;
    });
  }

  delete(id: string) {
    this.service.deleteSession(id).subscribe(() => {
      this.load();
    });
  }
}