//Preciso de uma função capaz de receber duas entradas: Login e Senha. 
//Ela deverá navegar em um lista pre-existente, com 3 usuários e então retornar o texto “Logado com sucesso.”
//caso exista um usuário com login e senha iguais aos informados.
//Caso não exista um usuário com login e senha informados, 
//uma mensagem dizendo “Usuário não encontrado.” deverá ser exibida.

//Entradas: login e senha
//Saídas: "Logado com sucesso." ou "Usuário não encontrado."
//Regras: Texto alfanumerico

//processamento:
//1. Criar uma lista de usuários com login e senha predefinidos
//2. Receber as entradas de login e senha do usuário
//3. Verificar se existe um usuário na lista com o login e senha informados
//4. Retornar a mensagem apropriada com base na verificação




const usuarios = [
  {
    nome: 'Matheus',
    login: 'math123',
    senha: '123'
  },
  {
    nome: 'Murilo',
    login: 'muri456',
    senha: '456'
  },
  {
    nome: 'Daniela',
    login: 'dani789',
    senha: '789'
  }
];

export function realizarLogin(login, senha) {
  // Utilizando o método forEach

  // let resultado = 'Usuário não encontrado.';

  //   usuarios.forEach (function(usuario) {
  //    if (usuario.login == login && usuario.senha == senha ) {
  //       resultado = 'Logado com sucesso.';
  //     }
  //   });

  //   return resultado;

  // Utilizando o método for...of

  for (let usuario of usuarios) {
    if (usuario.login == login && usuario.senha == senha) {
      return 'Logado com sucesso.';
    }
  }
  return 'Usuário não encontrado.';
};