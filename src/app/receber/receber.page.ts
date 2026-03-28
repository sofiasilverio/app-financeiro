import { Component } from '@angular/core';

@Component({
  selector: 'app-receber',
  templateUrl: './receber.page.html',
  styleUrls: ['./receber.page.scss'],
  standalone: false
})
export class ReceberPage {

  cliente: string = '';
  vencimento: string = '';
  recebimento: string = '';
  valor: string = '';

  listaRecebimentos: any[] = [];

  cadastrar() {
    if(this.cliente && this.vencimento && this.recebimento && this.valor) {
      this.listaRecebimentos.unshift({
        cliente: this.cliente,
        vencimento: this.vencimento,
        recebimento: this.recebimento,
        valor: this.valor
      });
      this.limparFormulario();
    }
  }

 
  excluir(index: number) {
    this.listaRecebimentos.splice(index, 1);
  }


  limparFormulario() {
    this.cliente = '';
    this.vencimento = '';
    this.recebimento = '';
    this.valor = '';
  }
}