import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.page.html',
  styleUrls: ['./menu.page.scss'],
  standalone: false
})
export class MenuPage {

  constructor(private router: Router) {}

  irCadastro() {
    this.router.navigate(['/cadastro']);
  }

  irReceber() {
    this.router.navigate(['/receber']);
  }

  irPagar() {
    this.router.navigate(['/pagar']);
  }

}
