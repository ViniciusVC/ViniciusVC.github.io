

//================================
// Construir JSON para imprimir
//================================

function buildDocumentJSON(layerGroups, layerLoose) {

    const groups = [...layerGroups.querySelectorAll('g')].map(g => {
      const color = g.getAttribute('data-color') || null;
      const lines = [...g.querySelectorAll('line[data-kind="line"]')].map(ln => ({
        id: ln.getAttribute('data-id'),
        x1: Number(ln.getAttribute('x1')),
        y1: Number(ln.getAttribute('y1')),
        x2: Number(ln.getAttribute('x2')),
        y2: Number(ln.getAttribute('y2')),
        tipo: ln.getAttribute('data-tipo') || 'parede',
        codigo: ln.getAttribute('data-codigo') || '0',
        cor: ln.getAttribute('data-cor') || '#808080',
        note: ln.getAttribute('data-note') || ''
      }));
      return { id: g.id, color, lines };
    });

    const looseLines = [...layerLoose.querySelectorAll('line[data-kind="line"]')].map(ln => ({
      id: ln.getAttribute('data-id'),
      x1: Number(ln.getAttribute('x1')),
      y1: Number(ln.getAttribute('y1')),
      x2: Number(ln.getAttribute('x2')),
      y2: Number(ln.getAttribute('y2')),
      tipo: ln.getAttribute('data-tipo') || '',
      codigo: ln.getAttribute('data-codigo') || '',
      cor: ln.getAttribute('data-cor') || '',
      note: ln.getAttribute('data-note') || ''
    }));

    const loosePoints = [...layerLoose.querySelectorAll('circle[data-kind="point"]')].map(pt => ({
      id: pt.getAttribute('data-id'),
      cx: Number(pt.getAttribute('cx')),
      cy: Number(pt.getAttribute('cy')),
      tipo: pt.getAttribute('data-tipo') || '',
      codigo: pt.getAttribute('data-codigo') || '',
      cor: pt.getAttribute('data-cor') || '',
      note: pt.getAttribute('data-note') || ''
    }));

    return { groups, loose: { lines: looseLines, points: loosePoints } };
  }

  
//================================
// Construir JSON para imprimir
//================================

function buildDocumentMap(layerGroups, layerLoose) {

  const docJsom = buildDocumentJSON(layerGroups, layerLoose);
    
    let docMap = 'export function fase_modelo1(Line, BSPNode) {';
    docMap += '\n // totalSectors: ' + docJsom.groups.length;
    
    if (docJsom.groups.length>0){
      docMap += '\n const sectors = [\n'
      for (let i=0; i<docJsom.groups.length; i++){
        docMap += '{ floor: '+i+',  ceil: 80 }, // nível do Chão, nível do Teto\n'
      }
      docMap += ']'
      for (let i=0; i<docJsom.groups.length; i++){
        docMap += '\n\n // --Sala'+i+'---id:'+ docJsom.groups[i].id + '----'
        docMap += '\n const sala'+i+' = ['
        for (let lin=0; lin<docJsom.groups[i].lines.length; lin++){
          if(docJsom.groups[i].lines[lin].tipo==="portal"){
            docMap += '\n new Line('+docJsom.groups[i].lines[lin].x1+', '+docJsom.groups[i].lines[lin].y1+', '+docJsom.groups[i].lines[lin].x2+', '+docJsom.groups[i].lines[lin].y2+', "'+docJsom.groups[i].color+'", '+docJsom.groups[i].lines[lin].codigo+', sectors['+i+'], true, sectors[2]) // Portal para o setor... ';
          }else{
            docMap += '\n new Line('+docJsom.groups[i].lines[lin].x1+', '+docJsom.groups[i].lines[lin].y1+', '+docJsom.groups[i].lines[lin].x2+', '+docJsom.groups[i].lines[lin].y2+', "'+docJsom.groups[i].color+'", '+docJsom.groups[i].lines[lin].codigo+', sectors['+i+']), // Parede solida. ';           
          }
        }
        docMap += '\n ]'
      }
    }

    docMap += '\n\n // totalParts: ' + docJsom.loose.lines.length;
    if(docJsom.loose.lines.length>0){
      for (let i=0; i<docJsom.loose.lines.length; i++){ 
        docMap += '\n\n //--Partição-' + i + '----id:'+ docJsom.loose.lines[i].id + '----'
        docMap += '\n const part'+i+' = new Line('+docJsom.loose.lines[i].x1+', '+docJsom.loose.lines[i].y1+', '+docJsom.loose.lines[i].x2+', '+docJsom.loose.lines[i].y2+');'
        docMap += '\n const nodeRight'+i+' = new BSPNode(part'+i+');'
      }
   
      for (let i=0; i<docJsom.loose.lines.length; i++){ 
        docMap += '\n // Lado ESQUERDO da Partição '+i+' (sala'+i+'/sectors['+i+'])';
        docMap += '\n root.front = { walls: sala'+i+' }; \n ';
        let nextSala = i+1;
        docMap += '\n // Lado DIREITO da Partição '+i+' (sala'+nextSala+'/sectors['+nextSala+'])';
        docMap += '\n root.back = nodeRight'+i+'; \n '
      }

      /*
      docMap += '\n // Lado esquerdo da Partição 2 (Sala Azul)'
      docMap += '\n nodeRight0.front = { walls: salaBlueWalls }; \n '
      docMap += '\n // Lado direito da Partição 2 (Sala Verde)'
      docMap += '\n nodeRight0.back = { walls: salaGreenWalls }; \n '
      */
   
    }

   

    docMap += '\n\n  // totalSprites: ' + docJsom.loose.points.length;
    if(docJsom.loose.points.length>0){
      docMap += '\n const sprites = [';
      for (let i=0; i<docJsom.loose.lines.length; i++){
        docMap += '\n { id:"' + docJsom.loose.points[i].id + '", tipo:'+docJsom.loose.points[i].tipo+', codigo: '+docJsom.loose.points[i].codigo+', x:'+docJsom.loose.points[i].cx+', y:'+docJsom.loose.points[i].cy+'},';
      }
      docMap += '\n ]'
    }

    return docMap
}

export {buildDocumentJSON, buildDocumentMap};