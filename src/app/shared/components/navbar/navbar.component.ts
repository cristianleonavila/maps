import { Component, inject } from '@angular/core';
import { routes } from '../../../app.routes';
import { JsonPipe } from '@angular/common';
import { Router } from '@angular/router';
import { tap } from 'rxjs';

@Component({
  selector: 'app-navbar',
  imports: [JsonPipe],
  templateUrl: './navbar.component.html',
  styles: ``
})
export class NavbarComponent {

  router = inject(Router);

  routes = routes.map(({path, title = 'Mapas en Angular'}) => ({path, title}));

  pageTitle = this.router.events.pipe(
    tap( event => console.log(event) )
  );

}
