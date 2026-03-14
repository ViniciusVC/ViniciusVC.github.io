# Copilot Instructions - Projeto 3DLabirinto (Multi-Motor)

## 📋 Visão Geral do Projeto

**3DLabirinto** é um jogo experimental educacional que implementa **3 motores de renderização diferentes** em JavaScript, permitindo comparação e testes entre técnicas clássicas e modernas. Cada motor oferece uma abordagem distinta para renderização e gameplay.

### 🎮 Os 3 Motores de Jogo

| Motor | Diretório | Tecnologia | Baseado Em | Uso Ideal |
|-------|-----------|-----------|-----------|----------|
| **Raycasting 2D** | `raycasting_grid/` | Canvas 2D + Raycasting | Wolfenstein (1992) | Testes de renderização clássica, performance em baixas especificações |
| **BSP Segmentado** | `bsp_segmentos/` | Canvas 2D + BSP Trees | Doom II (1994) | Testes de visibilidade, geometria complexa |
| **3D Real (Three.js)** | `com_threejs/` | WebGL + Three.js | Engines 3D modernas | Testes completos de gameplay, asset realism |

### Tecnologias Principais (Globais)
- **Linguagem**: JavaScript (ES6 Modules)
- **Estilo**: CSS3 (estilos base + controles PC)
- **Áudio**: HTML5 Audio API
- **Navegadores**: Modernos com suporte a módulos ES6

## 🏗️ Estrutura de Diretórios e Motores

```
/
├── raycasting_grid/          # Motor Raycasting 2D (Wolfenstein-like)
│   ├── js/
│   │   ├── play.js           # Game loop e renderização raycasting
│   │   ├── fases.js          # Mapas das fases
│   │   ├── inimigo.js        # Sistema de inimigos
│   │   └── ...
│   └── css/
│       └── estilo.css
│
├── bsp_segmentos/            # Motor BSP 2D (Doom-like)
│   ├── js/
│   │   ├── play.js           # Game loop e renderização BSP
│   │   ├── fases.js          # Mapas com segmentos
│   │   └── ...
│   └── css/
│       └── estilo.css
│
├── com_threejs/              # Motor 3D WebGL (Three.js)
│   ├── js/
│   │   ├── index.js          # Game loop e composição de cena
│   │   ├── fases.js          # Mapas 3D / camadas
│   │   ├── materiais.js      # Materiais e texturas Three.js
│   │   ├── inimigo.js        # Inimigos 3D
│   │   └── ...
│   └── css/
│       ├── estilo.css
│       └── estiloControlesPC.css
│
├── img/                       # Assets compartilhados entre motores
│   ├── decoracao/
│   ├── inimigos/
│   ├── interface/
│   ├── material/
│   ├── objetos/
│   └── portas/
│
├── sons/                      # Audio compartilhado
│
├── index.html                 # Selector de motor (ponto de entrada)
├── raycasting_grid.html       # Entrada para motor Raycasting
├── bsp_segmentos.html         # Entrada para motor BSP
├── com_threejs.html           # Entrada para motor Three.js
│
└── copilot-instructions.md    # Este arquivo
```

## 🎮 Os Três Motores - Conceitos Principais

### Motor 1: Raycasting 2D (`raycasting_grid/`)
**Baseado em**: Wolfenstein 3D (1992)  
**Renderização**: Canvas 2D + raycasting per-pixel

#### Como funciona:
- Mapa é uma grade 2D: `mapa[linha][coluna] = [tipo, altura, propriedade]`
- Para cada coluna horizontal do canvas, lança um raio
- Encontra a parede/objeto mais próximo e calcula distância
- Altura renderizada = altura da parede, distorção por perspectiva
- FOV (Field of View) = π/3 (60°)

#### Casos de uso:
✅ Performance em máquinas low-end  
✅ Nostalgia 2D com aparência 3D  
✅ Prototipagem rápida  
❌ Sem teto/chão texturas (caoeteto.js é muito pesado)  

---

### Motor 2: BSP Segmentado (`bsp_segmentos/`)
**Baseado em**: Doom II (1994)  
**Renderização**: Canvas 2D + BSP (Binary Space Partition)

#### Como funciona:
- Mapa usa BSP para dividir espaço recursivamente
- Renderiza segmentos em ordem front-to-back
- Melhor visibilidade e culling que raycasting puro
- Permite geometria mais complexa (paredes em ângulos)

#### Casos de uso:
✅ Geometria mais complexa que raycasting  
✅ Melhor performance em mapas densos  
✅ Efeitos visuais tipo Doom  
❌ Mais lento que raycasting puro  

---

### Motor 3: 3D Real com Three.js (`com_threejs/`)
**Baseado em**: Engines 3D modernas (Babylon.js, Unreal, etc.)  
**Renderização**: WebGL + Three.js

#### Como funciona:
- Mapa são camadas 3D com objetos Three.js.Mesh
- Câmera 3D real em espaço 3D
- Iluminação, sombras, e perspectiva automática
- Assets 3D (modelos, texturas high-res)

#### Casos de uso:
✅ Gráficos "realistas"  
✅ Gameplay 3D completo  
✅ Suporte a modelos CAD  
✅ Melhor controle de câmera  
❌ Performance em low-end  
❌ Maior uso de memória  

---

### Sistema de Mapa (Compartilhado)
- **Raycasting**: Array 2D `mapa[linha][coluna] = [tipo, altura]`
- **BSP**: Segmentos com nós BSP
- **Three.js**: Camadas 3D com objetos `Mesh, Group, Light`

**Regra de Tipos (RegraTIPO)**: Mapeamento numérico centralizado
- `0` = Vazio
- `1` = Piso sólido
- `5` = Parede
- `101` = Spawn do jogador
- `102` = Exit (saída)
- `6xx` = Portas
- Maiores = inimigos, objetos, decorações

### Universos/Temas (Compartilhados)
Todos os 3 motores suportam múltiplos temas:
- **Wolf**: Tema clássico Wolfenstein
- **Playtime**: Tema alternativo
- Fácil expandir: adicione `inimigos_[tema].js`, `armas_[tema].js`

## 🎯 Como Escolher o Motor Correto

### Para testes de renderização 2D e performance
→ Use **raycasting_grid/** (mais rápido, menor footprint)

### Para efeitos visuais complexos
→ Use **bsp_segmentos/** (melhor occlusion culling)

### Para gameplay 3D completo
→ Use **com_threejs/** (suporte completo a 3D, iluminação, câmera)

### Para adicionar uma feature global
1. Implemente em **um** motor primeiro
2. Teste e valide
3. Porte para os outros 2 motores mantendo API consistente

---

## 📝 Convenções de Código (Todos os Motores)

### Nomeação
- **Variáveis e Funções**: camelCase (ex: `novaFase`, `criaInimigo()`)
- **Constantes**: UPPER_SNAKE_CASE (ex: `MAX_DEPTH`, `FOV`)
- **Classes/Construtores**: PascalCase (quando aplicável)
- **Arquivos de módulos**: lowercase_com_underscore.js

### Padrões JavaScript
- **Módulos**: ES6 Modules (`import`/`export`)
- **Objetos**: Objetos literais para dados simples
- **Funções Factory**: Padrão para criar objetos (ex: `criaInimigo()`, `criaObjeto()`)
- **Escopo**: Evitar variáveis globais, usar escopo de módulo

### Comentários
```javascript
/* =========================
   SEÇÃO PRINCIPAL
========================= */

// Comentários inline para lógica complexa
// Use PT-BR para documentação
```

## 🎯 Fluxo Principal do Jogo

1. **Inicialização** (`index.js`)
   - Carrega recursos (texturas, sons)
   - Inicializa canvas e contexto 2D
   - Define objetos do jogador e da fase

2. **Carregamento da Fase** (`fases.js`)
   - Seleciona o mapa desejado
   - Instancia inimigos, objetos e decorações
   - Define posição inicial do jogador

3. **Game Loop** (animationFrame)
   - Processa entrada (teclado/mouse)
   - Atualiza posição do jogador
   - Detecta colisões
   - Renderiza raycasting
   - Atualiza UI (HUD)

4. **Renderização** (raycasting)
   - Para cada raio, encontra a parede/objeto mais próximo
   - Calcula altura e cor baseado na distância
   - Renderiza no canvas

## 🔧 Como Trabalhar com Diferentes Módulos

### Navegar Entre Motores
Abra o motor desejado no navegador (cada um tem sua entrada):
- **Raycasting**: Acesse `raycasting_grid.html` ou arquivo `index.html` do subdir
- **BSP**: Acesse `bsp_segmentos.html`
- **Three.js**: Acesse `com_threejs.html` ou `index.html` do subdir

Todos usam os **mesmos assets** em `/img/` e `/sons/` — mudanças em texturas afetam todos.

### Adicionar uma Nova Fase (Em Todos os Motores)
1. Crie `js/fase[N].js` no motor alvo com export `fase_modelo[N]()`
2. Defina array de mapa seguindo a estrutura do motor
3. Importe em `fases.js` e adicione à função `fase()`
4. **Importante**: mantenha **RegraTIPO() consistente** entre motores

### Adicionar Novo Universo/Tema (Todos os Motores)
1. Crie `js/armas_[tema].js` com armas específicas
2. Crie `js/inimigos_[tema].js` com inimigos específicos
3. Organize texturas em `img/[categoria]/[tema]/`
4. Para **Three.js**: atualize `materiais.js` com mapeamentos
5. Registre em `imglist_[tema].js` (ou `imglist.js` se centralizado)
6. Atualize seleção de universo em `index.js` (ou equivalente)

## ⌨️ Controles do Jogo
- **W/A/S/D**: Movimento
- **Q/E**: Olhar para os lados
- **Mouse Click/Lock**: Capturar mouse para tiro
- **Esc**: Sair/Pausa

## 🐛 Debugging

### Variáveis Globais Úteis
```javascript
pause          // true = pausa, false = jogando
zBuffer        // Array de profundidade para raycasting
info           // {nomeDaFase:("1"), universo:("Wolf", ...)}
faseAtual      // Referência ao objeto de fase atual
```

## 📚 Recursos para Estudar/Melhorar

### Otimizações Potenciais
- Implementar portal-based rendering (visibilidade)
- Adicionar texturas animadas para objetos e decorações
- Multithreading com Web Workers para raycasting pesado

### Expansões de Gameplay
- Sistema de chefes de fase
- Mais tipos de inimigos (voadores, etc.)
- Minimapa
- Inventário do jogador
- Diferentes armas (foguete, granada, mina-terrestre, etc.)
 
### Melhorias Técnicas
- Resolver capsula de bala não está saindo.
- Melhor gerenciamento de assets.
- Service Worker para cache offline.

## 🚀 Dicas para Copilot

Ao trabalhar neste projeto multi-motor:

1. **Antes de editar**: identifique qual motor será afetado
   - Mudança em `/img/` ou `/sons/` → **afeta todos os 3**
   - Mudança em `regradositens.js` → **afeta todos os 3**
   - Mudança em `index.js` do motor → **afeta apenas esse motor**

2. **Mantenha consistência**:
   - RegraTIPO() deve ter mesma semântica entre motores
   - API de variáveis globais (player, faseAtual, etc.) deve ser compatível
   - Nomes de assets (sprites, som) devem ser idênticos

3. **Performance**:
   - Raycasting: otimize loops, evite acessos a arrays desnecessários
   - BSP: minimize árvore, reutilize nós
   - Three.js: use object pooling para objetos frequentes, evite geometrias pesadas

4. **Código**:
   - Mantenha factory patterns (`criaX()`)
   - Use nomes descritivos em PT-BR
   - Documente breaking changes em estruturas de mapa
   - Sempre teste em múltiplos motores/universos ao adicionar features

5. **Assets**:
   - Mantenha organização em `/img/[categoria]/[tema]/`
   - Reutilize assets entre motores quando possível
   - Para Three.js: converta texturas para formatos comprimidos (WebP, etc.)

---

**Última atualização**: Março 2026  
**Versão do Projeto**: Multi-Motor (3 engines)  
**Status**: Em desenvolvimento educacional  

---

## 📝 Estrutura de Instruções por Motor

Para instruções específicas de cada motor, consulte:
- `raycasting_grid/` → Instruções de Raycasting (performance, FOV, NUM_RAYS)
- `bsp_segmentos/` → Instruções de BSP (segmentos, nós, visibilidade)
- `com_threejs/` → Instruções de Three.js (Three.Vector3, materiais, cena)
