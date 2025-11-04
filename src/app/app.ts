import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref, Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLinkWithHref],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('todolistCA');

  constructor(private router: Router, private route: ActivatedRoute) {
    const uri = `https://etr-central.com/auth?returnUrl=http://localhost:4200`;
    const encoded = encodeURI(uri);
    this.route.queryParamMap.subscribe((params) => {
      const token = params.get('tkn');
      if (token) {
        localStorage.setItem('tkn', token);
        this.router.navigateByUrl('/');
      }
    });
  }
}
