# Atualizações futuras do Bolão FC

## Migrar do Google Apps Script para o Supabase

**Por quê**
- O Apps Script leva de 1 a 3 s por chamada (partida a frio + leitura da planilha) e tem limite diário de execuções.
- O Supabase (Postgres) responde em cerca de 50–200 ms, sem partida a frio.
- Login pronto (e-mail e senha), que resolve o token perdido ao fechar o app.
- Tempo real: ranking e palpites da galera atualizam sem recarregar.

**Plano (aos poucos, sem tirar o bolão do ar)**
1. Ranking e jogos (as telas mais pesadas).
2. Login e palpites.
3. Administração (jogos, resultados, pagamentos, títulos, avisos).

**Pontos de atenção**
- A lógica hoje no Apps Script (`carregarDados`, palpites, admin etc.) precisa ser refeita no Supabase (banco + funções).
- Migrar os dados da planilha (usuários, jogos, palpites, pontos).
- Usuários atuais: novo cadastro ou migração das senhas.
- Pontuação (5 exato, 3 resultado) e fechamento do palpite no horário do jogo devem ficar no servidor.

**Primeiro passo**
Enviar o código do Apps Script (`.gs`) e a estrutura da planilha para desenhar as tabelas do Supabase e estimar o trabalho.
