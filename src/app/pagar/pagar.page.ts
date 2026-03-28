import { Component } from '@angular/core';

@Component({
  selector: 'app-pagar',
  templateUrl: './pagar.page.html',
  styleUrls: ['./pagar.page.scss'],
  standalone: false
})
export class PagarPage {

  fornecedor: string = '';
  vencimento: string = '';
  pagamento: string = '';
  valor: string = '';

  listaPagamentos: any[] = [];

  // Adiciona um pagamento à lista
  cadastrar() {
    if(this.fornecedor && this.vencimento && this.pagamento && this.valor) {
      this.listaPagamentos.unshift({
        fornecedor: this.fornecedor,
        vencimento: this.vencimento,
        pagamento: this.pagamento,
        valor: this.valor
      });
      this.limparFormulario();
    }
  }

  // Remove pagamento pelo índice
  excluir(index: number) {
    this.listaPagamentos.splice(index, 1);
  }

  // Limpa o formulário
  limparFormulario() {
    this.fornecedor = '';
    this.vencimento = '';
    this.pagamento = '';
    this.valor = '';
  }
}