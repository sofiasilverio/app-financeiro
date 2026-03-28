import { Component } from '@angular/core';

@Component({
  selector: 'app-cadastro',
  templateUrl: './cadastro.page.html',
  styleUrls: ['./cadastro.page.scss'],
  standalone: false
})
export class CadastroPage {

  nome: string = '';
  tipo: string = '';
  endereco: string = '';

  listaCadastros: any[] = [];

  // Adiciona novo cadastro no início da lista
  cadastrar() {
    if (this.nome && this.tipo && this.endereco) {
      this.listaCadastros.unshift({
        nome: this.nome,
        tipo: this.tipo,
        endereco: this.endereco
      });
      this.limparFormulario();
    }
  }

  // Remove cadastro pelo índice
  excluir(index: number) {
    this.listaCadastros.splice(index, 1);
  }

  // Limpa os campos do formulário
  limparFormulario() {
    this.nome = '';
    this.tipo = '';
    this.endereco = '';
  }

}