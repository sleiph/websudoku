# Sudoku Diário

Aplicativo web de Sudoku: um desafio novo a cada dia, igual para todos os jogadores, direto no navegador e sem necessidade de cadastro.

---

## Funcionalidades

- **Jogo Diário**: Um novo tabuleiro por dia baseado na data.
- **Dificuldade por Dia da Semana**:
  - **Segunda e Sexta-feira**: Fácil
  - **Terça, Quarta e Quinta-feira**: Médio
  - **Sábado e Domingo**: Difícil
- **Salvamento Automático (LocalStorage)**: Seu progresso e configurações ficam salvos. Pode recarregar a página à vontade.
- **Modo Rascunho / Anotações**: Marque os números possíveis dentro de cada célula.
- **Contador de Instâncias (1 1/9 ... 9 9/9)**: Acompanhamento de quantos números de cada dígito já foram posicionados, com marcação verde (✓) ao encontrar as 9 instâncias.
- **Configurações Flexíveis**:
  - **Validar valores preenchidos**: Destaca erros em vermelho se ativado.
  - **Preencher possibilidades automaticamente**: Calcula anotações válidas para todas as células vazias.
  - **Remover anotações conflitantes**: Apaga rascunhos da mesma linha, coluna e bloco ao preencher um número.
  - **Destacar números iguais**: Realça células com o mesmo valor da célula selecionada.
- **Cronômetro e Histórico de Datas**: Acompanhe o tempo de jogo e navegue por partidas de dias anteriores.
- **Teclado Físico e Virtual**: Suporte a atalhos no teclado (Setas, 1-9, Delete, `Shift` para rascunho, `Ctrl+Z` ou `U` para desfazer).

---

## Tecnologias Usadas

- **React 19** + **TypeScript**
- **Vite** (Ambiente de desenvolvimento e build)
- **Tailwind CSS v4** (Estilização responsiva)
- **Lucide React** (Ícones)
- **Canvas Confetti** (Efeito de comemoração ao vencer)

---

## Como Rodar o Projeto

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Gerar versão de produção
npm run build
```

---

## Fazer

- Destacar células com o mesmo dígito que o selecionado
- Manter os valores entre refreshs
- **Estatísticas e Sequência**: Registro de dias seguidos jogados, tempo médio e total de jogos concluídos.
- **Sistema de Dicas**: Dica passo a passo quando o jogador estiver travado.
- **Mais Temas Visuais**: Suporte a temas alternativos (Sepia, Alto Contraste, Neom).
- **Conquistas**: Medalhas ao completar desafios sem usar erros ou por bater recordes de tempo.
- Só marcar no count de digitos (?/9) os valores preenchidos certo
- distribuir melhor esse tabuleiro
- trocar essa cor indigo
- tirar esse ícone de IA
- favicon da página
- atalho pra anotar tudo???
