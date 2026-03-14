import { buildDocumentJSON, buildDocumentMap} from "./editmapvetorbuilddoc.js";

(function(){
  // ======= Modos =======
  const Modes = Object.freeze({
    ADD_POINT:'add_point', DRAW:'draw', ERASE_ITEM:'erase_item', GROUP:'group', UNGROUP:'ungroup', INFO:'info', NONE:'none'
  });
  let mode = Modes.NONE;

  // ======= DOM =======
  const stage = document.getElementById('stage');
  const layerLoose = document.getElementById('loose');   // pontos e linhas soltas
  const layerGroups = document.getElementById('groups'); // grupos de linhas
  const statusBar = document.getElementById('status');
  const telaprincipal = document.getElementById("telaprincipal");

  // Botoes principais
  const btnAddPoint = document.getElementById('btnAddPoint');
  const btnEraseItem = document.getElementById('btnEraseItem');
  const btnDraw = document.getElementById('btnDraw');
  const btnGroup = document.getElementById('btnGroup');
  const btnUngroup = document.getElementById('btnUngroup');
  const btnPrintJson = document.getElementById('btnPrintJson');
  const btnPrintMap = document.getElementById('btnPrintMap');
  const btnInfo = document.getElementById('btnInfo');
  const btnBackground = document.getElementById('btnBackground');
  const btnLoad     = document.getElementById('btnLoad');

  // janelas POP-UP
  const overlay = document.getElementById('overlay');
  const dlgTitle = document.getElementById('dlgTitle');

  // Janela Info:
  const dlgInfo  = document.getElementById('dlgInfo');
  const infoId   = document.getElementById('infoId');
  const infoTipo = document.getElementById('infoTipo');
  const infoGrupoRow = document.getElementById('infoGrupoRow');
  const infoGrupo = document.getElementById('infoGrupo');
  const infoCoords = document.getElementById('infoCoords');
  const tipoInput  = document.getElementById('tipoInput');
  const codigoInput  = document.getElementById('codigoInput');
  const corInput  = document.getElementById('corInput'); 
  const noteInput  = document.getElementById('noteInput');
  const btnSaveNote = document.getElementById('btnSaveNote');

  // Janela Codigo:
  const dlgMsg   = document.getElementById('dlgMsg');

  // Janela Background
  const dlgBackground  = document.getElementById('dlgBackground');
  const bgInput = document.getElementById('bgInput');
  const btnApplyBackground = document.getElementById('btnApplyBackground');

  // Janela Carrega JSON
  const dlgLoad  = document.getElementById('dlgLoad');

  const btnCloseOverlay = document.getElementById('btnCloseOverlay');


  // ======= Estado =======
  let pendingStart = null; // {x,y} para desenhar linha
  let currentGroup = null; // <g> grupo atual (criado a cada clique no botão Agrupar)
  let infoTargetEl = null; // elemento alvo na janela de Informação

  // ======= Utils =======
  const uid = (() => { let c = 0; return (p='id') => `${p}-${Date.now().toString(36)}-${(c++).toString(36)}`; })();

  const randomColor = () => {
    const h = Math.floor(Math.random()*360), s = 65, l = 55;
    return hslToHex(h, s, l);
  };

  function hslToHex(h, s, l) {
    s/=100; l/=100;
    const c=(1-Math.abs(2*l-1))*s, x=c*(1-Math.abs((h/60)%2-1)), m=l-c/2;
    let r=0,g=0,b=0;
    if (0<=h && h<60){r=c;g=x;b=0;} else if (60<=h && h<120){r=x;g=c;b=0;}
    else if (120<=h && h<180){r=0;g=c;b=x;} else if (180<=h && h<240){r=0;g=x;b=c;}
    else if (240<=h && h<300){r=x;g=0;b=c;} else {r=c;g=0;b=x;}
    const toHex=v=>Math.round((v+m)*255).toString(16).padStart(2,'0');
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  }


  /*=================================
        setMode
  ===================================*/
  const setMode = (m) => {
    mode = m;
    [btnAddPoint, btnEraseItem, btnDraw, btnGroup, btnUngroup, btnInfo].forEach(b => b.classList.remove('active'));
    if (m === Modes.ADD_POINT) btnAddPoint.classList.add('active');
    if (m === Modes.ERASE_ITEM) btnEraseItem.classList.add('active');
    if (m === Modes.DRAW)      btnDraw.classList.add('active');
    if (m === Modes.GROUP)     btnGroup.classList.add('active');
    if (m === Modes.UNGROUP)   btnUngroup.classList.add('active');
    if (m === Modes.INFO)      btnInfo.classList.add('active');  
    if (m !== Modes.DRAW) pendingStart = null; // cancelar desenho de linha pendente
    updateStatus();
    clearHoverStates();
  };

  // Explicação dos botões, quando mouse estiver sobre o botão. 
  const updateStatus = () => {
    const modeLabel = {
      [Modes.NONE]:      '—',
      [Modes.ADD_POINT]: 'Incluir item (clique para criar ponto)',
      [Modes.ERASE_ITEM]:'Apagar item (clique em ponto/linha para remover)',
      [Modes.DRAW]:      'Desenhar linha (clique início e fim)',
      [Modes.GROUP]:     currentGroup
                          ? `Agrupar (grupo atual: ${currentGroup.id}, cor ${currentGroup.getAttribute('data-color')})`
                          : 'Agrupar (clique no botão para iniciar novo grupo)',
      [Modes.UNGROUP]:   'Desagrupar (clique em linhas que estão dentro de um grupo)',
      [Modes.INFO]:      'Informação (clique em ponto/linha para ver detalhes)'
    }[mode];
    statusBar.textContent = `Modo: ${modeLabel}`;
  };

   const svgPoint = (evt) => {
    const pt = stage.createSVGPoint();
    const clientX = evt.clientX ?? (evt.touches && evt.touches[0]?.clientX);
    const clientY = evt.clientY ?? (evt.touches && evt.touches[0]?.clientY);
    pt.x = clientX; pt.y = clientY;
    const m = stage.getScreenCTM().inverse();
    return pt.matrixTransform(m);
  };

  const createLine = (x1,y1,x2,y2) => {
    const ln = document.createElementNS('http://www.w3.org/2000/svg','line');
    ln.setAttribute('x1', x1); ln.setAttribute('y1', y1);
    ln.setAttribute('x2', x2); ln.setAttribute('y2', y2);
    ln.setAttribute('data-kind', 'line'); ln.setAttribute('data-id', uid('ln'));
    ln.setAttribute('stroke', '#93c5fd');
    ln.setAttribute('stroke-width', '2');
    ln.setAttribute('stroke-linecap', 'round');
    
    ln.setAttribute('data-tipo', 'particao');
    ln.setAttribute('data-codigo', 0); // linha solta não tem código
    ln.setAttribute('data-corInput', '#93c5fd');

    layerLoose.appendChild(ln);
    return ln;
  };

  const createPoint = (cx, cy) => {
    const c = document.createElementNS('http://www.w3.org/2000/svg','circle');
    c.setAttribute('cx', cx); c.setAttribute('cy', cy);
    c.setAttribute('r', '4');
    c.setAttribute('data-kind', 'point'); c.setAttribute('data-id', uid('pt'));
    c.setAttribute('fill', getComputedStyle(document.documentElement).getPropertyValue('--point').trim() || '#fbbf24');
    c.setAttribute('stroke', '#1f2937');
    c.setAttribute('stroke-width', '1.5');

    c.setAttribute('data-tipo', 'sprit');
    c.setAttribute('data-codigo', 301);
    c.setAttribute('data-cor', '#1f2937');

    layerLoose.appendChild(c);
    return c;
  };

  const isLine  = (el) => el && el.tagName && el.tagName.toLowerCase() === 'line'  && el.getAttribute('data-kind') === 'line';
  const isPoint = (el) => el && el.tagName && el.tagName.toLowerCase() === 'circle'&& el.getAttribute('data-kind') === 'point';
  const isGroupedLine = (el) => isLine(el) && el.parentNode && el.parentNode.tagName && el.parentNode.tagName.toLowerCase()==='g';

  const createNewGroup = () => {
    const g = document.createElementNS('http://www.w3.org/2000/svg','g');
    g.id = uid('grp');
    const color = randomColor();
    g.setAttribute('data-color', color);
    layerGroups.appendChild(g);
    currentGroup = g;
    return g;
  };

  // Agrupar linha
  const moveLineToGroup = (lineEl, groupEl) => {
    // linha agrupada -> codigo:502, cor:color
    if (!isLine(lineEl) || !groupEl) return;
    const color = groupEl.getAttribute('data-color');
    lineEl.setAttribute('stroke', color);
    lineEl.setAttribute('data-tipo', 'parede');
    lineEl.setAttribute('data-codigo', 502); 
    lineEl.setAttribute('data-cor', color); // aplica cor do grupo na tela
    groupEl.appendChild(lineEl);
  };


  // Desagrupar linha
  const ungroupLineSafe = (lineEl) => {
    // linha desagrupada -> codigo:0, cor:'#93c5fd'
    if (!isGroupedLine(lineEl)) return;
    const grp = lineEl.parentNode;       // grupo antes de mover
    lineEl.setAttribute('stroke', '#93c5fd');
    
    lineEl.setAttribute('codigo', 0);
    lineEl.setAttribute('cor', color);
    layerLoose.appendChild(lineEl);      // move para soltos
    if (grp.childNodes.length === 0) {   // se grupo vazio, remove
      grp.parentNode.removeChild(grp);
      if (currentGroup && currentGroup.id === grp.id) currentGroup = null;
    }
  };

  const removeLine = (lineEl) => {
    if (!isLine(lineEl)) return;
    const parent = lineEl.parentNode;
    if (parent) parent.removeChild(lineEl);
    // Se era grupo e ficou vazio, remover o grupo
    if (parent && parent.tagName && parent.tagName.toLowerCase() === 'g' && parent.childNodes.length === 0) {
      parent.parentNode.removeChild(parent);
      if (currentGroup && currentGroup.id === parent.id) currentGroup = null;
    }
  };

  const removePoint = (pointEl) => {
    if (!isPoint(pointEl)) return;
    const parent = pointEl.parentNode;
    if (parent) parent.removeChild(pointEl);
  };

  const clearHoverStates = () => {
    stage.querySelectorAll('line[data-kind="line"]').forEach(ln => {
      ln.classList.remove('hover-delete','hover-group','hover-ungroup','hover-info');
    });
    stage.querySelectorAll('circle[data-kind="point"]').forEach(pt => {
      pt.classList.remove('hover-delete','hover-info');
    });
  };

  // ======= Botões (evitar propagação) =======
  [btnAddPoint, btnEraseItem, btnDraw, btnGroup, btnUngroup, btnPrintJson, btnPrintMap, btnInfo, btnBackground, btnLoad].forEach(b =>
    b.addEventListener('click', e => e.stopPropagation())
  );

  btnAddPoint.addEventListener('click', () => setMode(Modes.ADD_POINT));
  btnEraseItem.addEventListener('click', () => setMode(Modes.ERASE_ITEM));
  btnDraw.addEventListener('click',      () => setMode(Modes.DRAW));
  btnUngroup.addEventListener('click',   () => setMode(Modes.UNGROUP));

  // Cada clique em "Agrupar linhas" cria um NOVO grupo
  btnGroup.addEventListener('click', () => {
    setMode(Modes.GROUP);
    createNewGroup();
    updateStatus();
  });


  //================================
  // Abrir janela Imprimir JSON
  //================================
  btnPrintJson.addEventListener('click', () => {
    // Imprimir: JSON com grupos + não agrupados (com notas) + rolagem
    openWin('Imprimir código (JSON)','dlgMsg');
    const doc = buildDocumentJSON(layerGroups, layerLoose);
    dlgMsg.textContent = JSON.stringify(doc, null, 2); // ✅ estrutura JSON
    overlay.classList.add('open');
  });

  //==================================
  // Abrir janela Imprimir CODIGO MAP
  //==================================
  btnPrintMap.addEventListener('click', () => {
    // Imprimir: parede/portal/sprite/partição/codigo/cor
    openWin('Imprimir código mapa','dlgMsg'); 
    const doc = buildDocumentMap(layerGroups, layerLoose);
    dlgMsg.textContent = doc; 
    overlay.classList.add('open');
  });

  //==================================
  // Abrir janela Background image
  //==================================
  btnBackground.addEventListener('click', () => {
    openWin('Imagem para Background','dlgBackground');
    //showOnly('bg'); // <==ERRO
    overlay.classList.add('open');
  });

  btnApplyBackground.addEventListener('click', () => {
    const url = (bgInput.value || '').trim();
    // aplica imagem ao fundo (abaixo do SVG)
    console.log("backgroundImage='"+url)
    if(url===''){
    telaprincipal.style.backgroundImage = "url('./img/editor_map_vetor/doomlevel1.gif')";
    }else{
      telaprincipal.style.backgroundImage = "url('"+url+"')"
    }
    overlay.classList.remove('open');
  });

  //==================================
  // Abrir janela Carregar JSON
  //==================================
  btnLoad.addEventListener('click', () => {
    openWin('Carregar JSON','dlgLoad');
    //showOnly('load'); // < -- ERRO
    overlay.classList.add('open');
  });

  // Informação
  btnInfo.addEventListener('click', () => setMode(Modes.INFO));

  // Overlay fechar
  btnCloseOverlay.addEventListener('click', () => overlay.classList.remove('open'));
  overlay.addEventListener('click', (e) => { if (e.target === overlay) overlay.classList.remove('open'); });

  // ======= Hovers =======
  stage.addEventListener('mousemove', (e) => {
    clearHoverStates();
    const t = e.target;

    if (mode === Modes.ERASE_ITEM) {
      if (isLine(t))  t.classList.add('hover-delete');
      if (isPoint(t)) t.classList.add('hover-delete');
      stage.style.cursor = (isLine(t) || isPoint(t)) ? 'pointer' : 'default';
      return;
    }

    if (mode === Modes.GROUP && isLine(t)) {
      t.classList.add('hover-group');  stage.style.cursor='pointer'; return;
    }

    if (mode === Modes.UNGROUP && isGroupedLine(t)) {
      t.classList.add('hover-ungroup'); stage.style.cursor='pointer'; return;
    }

    if (mode === Modes.INFO && (isLine(t) || isPoint(t))) {
      t.classList.add('hover-info');   stage.style.cursor='pointer'; return;
    }

    stage.style.cursor = (mode === Modes.DRAW || mode === Modes.ADD_POINT) ? 'crosshair' : 'default';
  });

  // ======= Clique no SVG =======
  stage.addEventListener('click', (e) => {
    const target = e.target;

    if (mode === Modes.ADD_POINT) {
      const { x, y } = svgPoint(e);
      createPoint(x, y);
      return;
    }

    if (mode === Modes.DRAW) {
      const { x, y } = svgPoint(e);
      if (!pendingStart) { pendingStart = { x, y }; updateStatus(); return; }
      createLine(pendingStart.x, pendingStart.y, x, y);
      pendingStart = null; updateStatus(); return;
    }

    if (mode === Modes.ERASE_ITEM) {
      if (isLine(target)) { removeLine(target); return; }
      if (isPoint(target)) { removePoint(target); return; }
      return;
    }

    if (mode === Modes.GROUP) {
      if (!currentGroup) createNewGroup(); // segurança
      if (isLine(target)) moveLineToGroup(target, currentGroup);
      updateStatus();
      return;
    }

    if (mode === Modes.UNGROUP) {
      if (isGroupedLine(target)) ungroupLineSafe(target);
      updateStatus();
      return;
    }

    if (mode === Modes.INFO) {
      if (isLine(target) || isPoint(target)) {
        infoTargetEl = target; // Alvo da janela info
        openInfoForElement(target);
      }
      return;
    }
  });
  
  // =================================== 
  // Mostrar conteudo de Janela
  // ===================================
  function openWin(titulo,janelaabra) {
    dlgTitle.textContent = titulo;
    dlgInfo.style.display = 'none'; // Mostrar janela Info
    dlgMsg.style.display = 'none'; // Esconder janela Codigo
    dlgBackground.style.display = 'none'; // Esconder janela Codigo
    dlgLoad.style.display = 'none'; // Esconder janela Codigo
    if (janelaabra=="dlgMsg") {
      dlgMsg.style.display = 'block'; // Mostra janela Codigo
    }else if(janelaabra=="dlgInfo"){
      dlgInfo.style.display = 'block'; // Mostrar janela Info
    }else if(janelaabra=="dlgBackground"){
      dlgBackground.style.display = 'block'; // Mostrar janela Info
    }else if(janelaabra=="dlgLoad"){
      dlgLoad.style.display = 'block'; // Mostrar janela Info
    }else{
      dlgTitle.textContent = 'ERRO';
    }
  }

  // =================================== 
  // Janela de Informação (detalhes)
  // ===================================
  function openInfoForElement(el) {   
    openWin('Informação do item','dlgInfo');
    const id = el.getAttribute('data-id');
    infoId.textContent = id;

    if (isPoint(el)) {
      infoTipo.textContent = 'ponto';
      infoGrupoRow.style.display = 'none';
      const cx = el.getAttribute('cx'), cy = el.getAttribute('cy');
      infoCoords.textContent = `(cx=${cx}, cy=${cy})`;
    } else if (isLine(el)) {
      infoTipo.textContent = 'linha';
      const parent = el.parentNode;
      const groupId = (parent && parent.tagName && parent.tagName.toLowerCase()==='g') ? parent.id : '(sem grupo)';
      infoGrupoRow.style.display = 'block';
      infoGrupo.textContent = groupId;
      const x1 = el.getAttribute('x1'), y1 = el.getAttribute('y1');
      const x2 = el.getAttribute('x2'), y2 = el.getAttribute('y2');
      infoCoords.textContent = `(${x1}, ${y1}) -> (${x2}, ${y2})`;
    }

    // Carregar tipo (Parede/Portal/Sprite/Partição)
    const tipo = el.getAttribute('data-tipo') || '';
    tipoInput.value = tipo;

    // Carregar codigo (205)
    const codigo = el.getAttribute('data-codigo') || '';
    codigoInput.value = codigo; 

    // Carregar cor ("#123456")
    const cor = el.getAttribute('data-cor') || el.getAttribute('stroke');
    corInput.value = cor;

    // Carregar nota
    const note = el.getAttribute('data-note') || '';
    noteInput.value = note;

    overlay.classList.add('open');
  }

  // !!!!!!
  //layerGroups, layerLoose 
  // salvando dados na JANELA INFO.
  btnSaveNote.addEventListener('click', () => {
    //Incluir estes campos tambem:
    // tipoInput, codigoInput, corInput

    if (!infoTargetEl) return;
    infoTargetEl.setAttribute('data-tipo', tipoInput.value || '');
    infoTargetEl.setAttribute('data-codigo', codigoInput.value || '0');
    infoTargetEl.setAttribute('data-cor', corInput.value || '#505050');
    infoTargetEl.setAttribute('data-note', noteInput.value || '');
    
    overlay.classList.remove('open'); // Fechar janela.
  });



  // Inicial
  setMode(Modes.DRAW);
})();