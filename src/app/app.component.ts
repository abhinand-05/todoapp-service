import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <main>
      <header class="header">
        <h1>To Do App</h1>
       
      </header>

      <app-task-list></app-task-list>

      <footer class="footer">
        <small></small>
      </footer>
    </main>
  `,
  styles: [`
    main { font-family: Arial, sans-serif; padding:18px; }
    .header { text-align:center; margin-bottom:12px; }
    .subtitle { color:#666; margin-top:6px; }
    .footer { text-align:center; margin-top:18px; color:#888; }
  `]
})
export class AppComponent {}

