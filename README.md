# Técnico Brasil

Jogo de técnico de futebol no navegador, em um único arquivo (`index.html`).

Você funda um clube no interior, começa na Série D e no estadual e tenta chegar à Série A, à Libertadores e à Copa do Mundo. Tem partidas ao vivo, tática, mercado, estaduais de todo o Brasil, copas nacionais do exterior, carreira pelo mundo, narração e compartilhamento.

## Como jogar

Abra o `index.html` no navegador. O progresso fica salvo no próprio navegador.

Fora do Claude, o diário de bordo (registro de erros) fica só no aparelho, e o download de arquivos usa o download normal do navegador.

## Pastas

- `index.html`: o jogo completo (versão 3.8).
- `dev/`: os blocos (`blockN.js`) e scripts (`patchN.py`) usados para montar cada versão.
- `tests/`: testes com Playwright (simulação de temporadas, migração de saves, telas no PC e no celular).
