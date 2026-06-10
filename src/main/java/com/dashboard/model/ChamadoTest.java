package com.dashboard.projeto.model;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class ChamadoTest {

    @Test
    void testCriacaoDeChamado() {

        // 1. Preparação (Arrange): Definimos os dados que vamos usar no teste
        String tituloEsperado = "Sistema fora do ar";
        String descricaoEsperada = "Não consigo acessar o portal acadêmico";

        // 2. Ação (Act): Executamos o método que queremos testar (criar o objeto)
        Chamado novoChamado = new Chamado(tituloEsperado, descricaoEsperada);

        // 3. Verificação (Assert): Conferimos se o Java fez o que deveria ter feito
        assertNotNull(novoChamado.getId(),
                "Falha: O ID do chamado não deveria ser nulo!");

        assertEquals("Aberto", novoChamado.getStatus(),
                "Falha: O status inicial deve ser sempre 'Aberto'!");

        assertEquals(tituloEsperado, novoChamado.getTitulo(),
                "Falha: O título salvo está diferente do digitado!");

        assertEquals(descricaoEsperada, novoChamado.getDescricao(),
                "Falha: A descrição salva está diferente!");
    }
}