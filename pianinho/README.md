# Pianinho

Pianinho é uma aplicação web simples de piano virtual desenvolvida com HTML, CSS e JavaScript. As teclas podem ser acionadas com o mouse, toque ou teclado físico, e o som é gerado pelo Web Audio API do navegador.

O projeto possui teclas brancas e pretas, controles de volume e frequência, gravação das teclas tocadas e oito sequências musicais predefinidas.

## Funcionalidades

- Piano virtual com teclas brancas e sustenidos.
- Execução por clique, toque ou teclado físico.
- Controle de ajuste grave/agudo.
- Controle da altura do som.
- Controle da duração da nota.
- Log das teclas tocadas.
- Registro dos nomes das notas tocadas, separados por vírgula.
- Reprodução das teclas gravadas no log.
- Oito músicas predefinidas.

## Como tocar

Use as teclas brancas do teclado:

| Tecla | Nota |
| --- | --- |
| Q | Dó |
| W | Ré |
| E | Mi |
| R | Fá |
| T | Sol |
| Y | Lá |
| U | Si |
| I | Dó+ |
| O | Ré+ |
| P | Mi+ |
| Z | Fá+ |
| X | Sol+ |
| C | Lá+ |
| V | Si+ |
| B | Dó++ |
| N | Ré++ |
| M | Mi++ |

Use as teclas pretas com os seguintes atalhos:

| Tecla | Nota |
| --- | --- |
| 2 | Dó sustenido |
| 3 | Ré sustenido |
| 5 | Fá sustenido |
| 6 | Sol sustenido |
| 7 | Lá sustenido |
| 9 | Dó sustenido+ |
| 0 | Ré sustenido+ |
| S | Fá sustenido+ |
| D | Sol sustenido+ |
| F | Lá sustenido+ |
| H | Dó sustenido++ |
| J | Ré sustenido++ |

Também é possível clicar diretamente nas teclas da interface.

## Painel de controle

- **Grave / Agudo:** ajusta a frequência das notas.
- **Altura do Som:** define o volume inicial da nota.
- **Duração:** define por quanto tempo o som permanece ativo.
- **Velocidade da Música:** define o intervalo entre notas, de 100 ms a 600 ms. O valor inicial é 300 ms.

## Log de teclas

Cada tecla tocada é adicionada ao painel **Log**. Os controles disponíveis permitem:

- Limpar o conteúdo do log.
- Reproduzir as teclas gravadas em sequência.

Uma tecla também pode ser acionada por Enter ou Espaço quando o elemento de uma tecla preta estiver selecionado.

## Músicas

O painel **Musicas** oferece oito sequências predefinidas. As opções são iniciadas pelos botões `Tocar Música 1` até `Tocar Música 8`.

Enquanto uma sequência estiver sendo reproduzida, novos comandos de música ou reprodução do log aguardam até o término da execução atual.

## Execução

Como o JavaScript utiliza módulos ES (`type="module"`), abra o projeto por meio de um servidor HTTP local.

Na pasta do projeto, execute:

```powershell
python -m http.server 8080
```
ou

```powershell
npm start
```

Depois, acesse:

```text
http://localhost:8080/static/pianinho/index.html
```

Também é possível usar uma extensão como Live Server no VS Code.

## Estrutura do projeto

```text
pianinho/
├── index.html   # Estrutura da interface
├── style.css    # Estilos e responsividade
├── main.js      # Interações, áudio e reprodução
├── musicas.js   # Sequências musicais
└── README.md
```

## Tecnologias

- HTML5
- CSS3
- JavaScript
- Web Audio API
