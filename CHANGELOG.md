# Changelog

O formato segue o [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/), e o projeto usa
[versionamento semântico](https://semver.org/lang/pt-BR/).

## [Não lançado]

## [0.1.5] - 2026-12-20

### Corrigido

- O app avisa quando as cores têm contraste insuficiente ou estão invertidas e oferece
  restaurar as cores antes de gerar.
- Novos códigos de Wi-Fi ficam fora do histórico. Entradas antigas não exibem senha ou
  miniatura na lista. Copiar e compartilhar Wi-Fi usam apenas a imagem, que contém a senha.

## [0.1.4] - 2026-11-29

### Corrigido

- O tipo e o tamanho escolhidos ficam legíveis: o texto branco ia sobre o violeta do app, a
  4,2:1, abaixo dos 4,5 da WCAG. O fundo do botão escolhido é o mesmo violeta, fechado até
  7:1 com o branco.

## [0.1.3] - 2026-11-28

### Corrigido

- O tamanho do QR Code deixa de ser um select nativo, cujo menu o navegador desenha fora do
  tema do RoqueOS, e vira uma fileira de botões como a do tipo (Pequeno, Médio, Grande e HD),
  com o escolhido marcado. Trocar de tamanho apaga a imagem de antes, como a cor.

## [0.1.2] - 2026-11-28

### Mudado

- O `app-sdk` sobe para a 0.4.0, que traz `sistema.tela` (celular ou mesa, ponteiro e área
  segura) e `sistema.atalhos` como capacidades opcionais.
- O kit `@roqueos-apps/ui` sobe para a 0.8.0: o texto e os botões do kit passam de 4,5:1 de
  contraste no tema claro e no escuro (0.7.0), e a casca de app fica disponível.

### Adicionado

- A documentação no padrão da família (18/11/2026): `docs/` em inglês e o par em `docs/pt-BR/`,
  declarados em `docs/docs.json` (começar, arquitetura, referência, operação, quando quebra,
  glossário, estender, integrações, modelo de ameaças e testes). O `README.md` e o
  `CONTRIBUTING.md` passam a ser em inglês, com o par em `README.pt-BR.md` e
  `docs/pt-BR/CONTRIBUTING.md`.

### Mudado

- O kit de interface (`@roqueos-apps/ui`) entra por HTTPS (`github:roqueos-apps/ui#v0.6.0`), no
  mesmo commit de antes (`d2a66cb`). Pelo `git+ssh` o GitHub Actions não instalava sem chave,
  nem com o repo aberto (medido em 29/09 no `verificar`: `Permission denied (publickey)`).

## [0.1.1] - 2026-09-28

A auditoria de paridade de 28/09/2026 (Goal 28): o founder pediu que nenhuma funcionalidade
se perdesse na saída do núcleo.

### Adicionado

- `paridade.json`: o inventário do que o QR Code fazia dentro do RoqueOS, item por item, e o que
  aconteceu com cada coisa na saída (55 itens: 37 mantidas, 18 mudaram, 0 perdidas). Cada item
  cita o teste deste repo que o prova, ou a evidência, e o RoqueOS confere o arquivo no pacote
  instalado: teste citado que não existe mais, estado de dúvida ou perda sem decisão escrita
  reprovam. O arquivo vai no pacote (`files`).

### Corrigido

- **Texto de 2.332 a 2.953 bytes volta a caber.** A correção de erro estava fixa na M; o
  serviço de antes usava a L. Agora tenta a M (que aguenta o código riscado) e cai para a L
  quando o texto não cabe.
- **Copiar e Compartilhar no Safari do iPhone**: nada é esperado antes de chamar a área de
  transferência e a folha de compartilhar (o PNG sai da imagem sem `await`), porque o Safari
  só aceita as duas dentro do toque. A imagem recusada na área de transferência cai no texto
  do código.
- **Compartilhar leva o texto do código junto do PNG**, e o aparelho que não compartilha
  arquivo abre a folha com o texto, como antes; sem folha nenhuma, copia.

### Mudado

- O histórico que ainda não chegou mostra a barra do carregando (o spinner de antes), e a
  folha do histórico fecha também arrastando a alça (kit `ui` 0.6.0).

## [0.1.0] - 2026-09-28

O QR Code sai do RoqueOS (Onda 4b do Goal 28), no app-sdk 0.2.0 e no kit `ui` 0.2.0.

### Mudado

- **O código é desenhado no aparelho**, pelo pacote `qrcode`. O app de antes pedia a imagem a
  `api.qrserver.com` com o texto na URL e guardava essa URL no histórico: a senha de um Wi-Fi
  em QR passava por um terceiro.
- O histórico guarda só o texto, as cores, o tamanho e o tipo, com os nomes de campo de antes;
  a URL da imagem e os dados da conta não são mais gravados. As miniaturas são desenhadas no
  aparelho.
- Sem conta o código é gerado do mesmo jeito; só o histórico fica de fora. Antes, sem conta,
  nada era gerado.
- **Copiar** copia a imagem (ou o texto do código, onde o navegador não copia imagem), e não
  mais a URL do terceiro. **Compartilhar** manda o PNG.
- Abrir uma entrada do histórico desenha o código sem criar outra entrada.
- Os modelos de cada tipo (e-mail, telefone, Wi-Fi, SMS) vêm no idioma da pessoa, e os nomes
  dos tipos estão nos dez idiomas (antes, em português em todos).
- As cores pelo seletor de cor do navegador, no lugar do do Quasar.
- A descrição dizia "Gere e escaneie QR Codes"; o app nunca leu QR Code. Agora diz o que ele faz,
  nos dez idiomas (antes em inglês em oito).

### Adicionado

- Aviso quando o texto é longo demais para um QR Code.
- O tamanho HD (800 px) com rótulo nos dez idiomas.
