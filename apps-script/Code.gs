// Ejecutar configurar una vez desde el editor del formulario.
function configurar() {
  const form = FormApp.getActiveForm();
  if (!form) throw Error('Abre Apps Script desde el formulario original.');
  contar_(form);
  PropertiesService.getScriptProperties().setProperty('FORM_ID',form.getId());
}
function resultados(){
  const id = PropertiesService.getScriptProperties().getProperty('FORM_ID');
  if (!id) throw Error('Falta ejecutar configurar.');
  return contar_(FormApp.openById(id));
}
function contar_(form){
  const grids=form.getItems(FormApp.ItemType.CHECKBOX_GRID);
  if(grids.length!==1) throw Error('Se esperaba una única cuadrícula de casillas.');
  const grid=grids[0].asCheckboxGridItem();
  const norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase().replace(/^e\s+sabado$/,'sabado');
  const dias='lunes martes miercoles jueves viernes sabado domingo'.split(' ');
  const filas=grid.getRows().map(r=>['semana 21','semana 28','semana 4'].indexOf(norm(r)));
  const cols=grid.getColumns().map(c=>dias.indexOf(norm(c)));
  if([filas,cols].some((a,i)=>a.includes(-1)||a.length!==[3,7][i]||new Set(a).size!==a.length)) throw Error('Comprueba semanas y días.');
  const votes=Array(21).fill(0), entries=form.getResponses();
  for(const entry of entries){
    const item=entry.getResponseForItem(grids[0]);
    if(!item)continue;
    const rows=item.getResponse();
    rows.forEach((row,i)=>{
      if(!row)return;
      const seen=new Set();
      for(const value of [].concat(row)){
        if(!value)continue;
        const day=dias.indexOf(norm(value));
        if(day<0||filas[i]===undefined)throw Error('Casilla desconocida.');
        seen.add(day);
      }
      seen.forEach(day=>votes[7*filas[i]+day]++);
    });
  }
  return {votes,total:entries.length};
}
function doGet() {
  const cache = CacheService.getScriptCache();
  let json = cache.get('recuento');
  if (!json) {
    json = JSON.stringify(resultados());
    cache.put('recuento', json, 15);
  }
  return ContentService.createTextOutput(json).setMimeType(ContentService.MimeType.JSON);
}
