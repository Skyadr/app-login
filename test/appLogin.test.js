import { realizarLogin } from '../src/appLogin.js';
import assert from 'node:assert';


describe("Testes para a função de login", function() {
    it("Deve retornar 'Logado com sucesso.' para um usuário válido", function() {
        //Arrange
        const login = 'math123';
        const senha = '123';
        const resultadoEsperado = 'Logado com sucesso.';

        //Act
        const resultado = realizarLogin(login, senha);

        //Assert
        assert.strictEqual(resultado, resultadoEsperado);
    });
    it("Deve retornar 'Usuário não encontrado.' para um usuário inválido", function() {
        //Arrange
        const login = 'usuarioInvalido';
        const senha = 'senhaInvalida';
        const resultadoEsperado = 'Usuário não encontrado.';

        //Act
        const resultado = realizarLogin(login, senha);

        //Assert
        assert.strictEqual(resultado, resultadoEsperado);
    });
    it("Deve retornar 'Senha inválida.' para informar usuário válido com senha inválida", function() {
        //Arrange
        const login = 'math123';
        const senha = 'senhaInvalida';
        const resultadoEsperado = 'Usuário não encontrado.';

        //Act
        const resultado = realizarLogin(login, senha);

        //Assert
        assert.strictEqual(resultado, resultadoEsperado);
    });
   
});