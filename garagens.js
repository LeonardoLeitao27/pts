/*!
 * garagens.js — mapa das garagens (G1, G2, G3, Térreo e S1) em SVG, uma garagem por vez.
 *
 * NAVEGADOR:
 *   <div id="app"></div>
 *   <script src="garagens.js"></script>
 *   <script>
 *     const mapa = Garagens.mount(document.getElementById('app'), {
 *       placas: { 'G1-S-01': 'ABC1D23' },             // id da vaga -> placa
 *       onSelect: (vaga) => {},                         // clicou numa vaga
 *       onPlacaChange: (vaga, placa) => {}              // digitou/removeu placa no painel
 *     });
 *     mapa.setPlaca('G2-S-05', 'XYZ9K88');   mapa.setPlacas({...});   mapa.mostrar('G3');
 *
 *     // Placa entrou -> carrinho neon (cor aleatória) sai da ENTRADA, anda pela circulação e estaciona na vaga:
 *     mapa.setPlaca('G2-S-05', 'XYZ9K88');            // anima (e troca para a garagem da vaga)
 *     mapa.entrar('G1-S-13', 'ABC1D23', { cor:'#0ff' }) // igual; devolve Promise que resolve quando o carro chega
 *     mapa.setPlaca(id, placa, { animar:false })       // sem animação · setPlacas({...}) também não anima
 *     mapa.simular('G1-S-13')                           // só mostra o trajeto, sem mudar placa
 *     // teste: painel "Teste de trajetos" envia N carros para vagas livres aleatórias (opts.teste:false esconde)
 *     // opts extras: animar:false (desliga), seguirEntrada:false (não troca de garagem), corCarro:'#f0f' ou () => cor
 *   </script>
 *
 * NODE (só os dados, sem DOM):
 *   const { GARAGENS, todasVagas, achar } = require('./garagens.js');
 *   todasVagas()  -> [{ id:'G1-S-01', garagem:'G1', vaga:'S-01', apto:'503', extra:true, tipo:'normal', ... }]
 *
 * Cada vaga tem um `id` único e estável (ex.: 'G2-S-14', 'T-ap611E', 'S1-S-25-2'): use como chave no banco.
 * Coordenadas (x,y,w,h) ficam no próprio JSON abaixo: dá para ajustar à mão.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Garagens = factory();
})(typeof self !== 'undefined' ? self : this, function () {

  const GARAGENS = [{"id":"S1","nome":"S1","viewBox":"42.7 190.3 738.3 348.2","escala":1,"decor":[{"t":"outline","x":50.7,"y":199.5,"w":722.3,"h":331},{"t":"core","x":524.5,"y":204.5,"w":95,"h":120,"label":"Elevadores / Escada","id":"S1-d2"},{"t":"room","x":55.7,"y":469.5,"w":52,"h":56,"label":"QUARTO CAMERON","id":"S1-d3"},{"t":"portao","id":"S1-PORTAO1","x":642.1,"y":198.3,"w":44,"h":7,"label":"PORTÃO"},{"t":"pista","id":"S1-d5","x":84,"y":215.5,"w":579.1,"h":150.8,"lw":24.8,"pts":[{"x":578.3,"y":0},{"x":579.1,"y":46.1},{"x":579.1,"y":149.1},{"x":521.4,"y":147.5},{"x":466.2,"y":147.5},{"x":278.4,"y":149.1},{"x":72.5,"y":149.1},{"x":0,"y":150.8}]},{"t":"pista","id":"S1-d6","x":659.8,"y":365.4,"w":1,"h":112.1,"lw":24.8,"pts":[{"x":0,"y":0},{"x":0,"y":61},{"x":0,"y":92.3},{"x":0,"y":112.1}]}],"vagas":[{"id":"S1-ap507","vaga":null,"apto":"507","extra":false,"tipo":"normal","x":70.5,"y":206.5,"w":31,"h":59},{"id":"S1-ap505","vaga":null,"apto":"505","extra":false,"tipo":"normal","x":70.5,"y":265.5,"w":31,"h":59},{"id":"S1-ap1112","vaga":null,"apto":"1112","extra":false,"tipo":"normal","x":111.5,"y":206.5,"w":31,"h":59},{"id":"S1-ap1111","vaga":null,"apto":"1111","extra":false,"tipo":"normal","x":111.5,"y":265.5,"w":31,"h":59},{"id":"S1-ap1110","vaga":null,"apto":"1110","extra":false,"tipo":"normal","x":142.5,"y":206.5,"w":31,"h":59},{"id":"S1-ap1109","vaga":null,"apto":"1109","extra":false,"tipo":"normal","x":142.5,"y":265.5,"w":31,"h":59},{"id":"S1-S-44","vaga":"S-44","apto":"1108","extra":false,"tipo":"normal","x":173.5,"y":206.5,"w":31,"h":59},{"id":"S1-S-45","vaga":"S-45","apto":"1107","extra":false,"tipo":"normal","x":173.5,"y":265.5,"w":31,"h":59},{"id":"S1-S-46","vaga":"S-46","apto":"1106","extra":false,"tipo":"normal","x":204.5,"y":206.5,"w":31,"h":59},{"id":"S1-S-47","vaga":"S-47","apto":"1105","extra":false,"tipo":"normal","x":204.5,"y":265.5,"w":31,"h":59},{"id":"S1-S-48","vaga":"S-48","apto":"1104","extra":false,"tipo":"normal","x":235.5,"y":206.5,"w":31,"h":59},{"id":"S1-S-49","vaga":"S-49","apto":"1103","extra":false,"tipo":"normal","x":235.5,"y":265.5,"w":31,"h":59},{"id":"S1-S-50","vaga":"S-50","apto":"1102","extra":false,"tipo":"normal","x":285.5,"y":206.5,"w":31,"h":59},{"id":"S1-S-51","vaga":"S-51","apto":"1101","extra":false,"tipo":"normal","x":285.5,"y":265.5,"w":31,"h":59},{"id":"S1-S-52","vaga":"S-52","apto":"610","extra":false,"tipo":"normal","x":316.5,"y":206.5,"w":31,"h":59},{"id":"S1-S-53","vaga":"S-53","apto":"608","extra":false,"tipo":"normal","x":316.5,"y":265.5,"w":31,"h":59},{"id":"S1-S-54","vaga":"S-54","apto":"806","extra":false,"tipo":"normal","x":361.5,"y":206.5,"w":31,"h":59},{"id":"S1-S-55","vaga":"S-55","apto":"303","extra":false,"tipo":"normal","x":361.5,"y":265.5,"w":31,"h":59},{"id":"S1-S-56","vaga":"S-56","apto":"302","extra":false,"tipo":"normal","x":392.5,"y":206.5,"w":31,"h":59},{"id":"S1-S-57","vaga":"S-57","apto":"301","extra":false,"tipo":"normal","x":392.5,"y":265.5,"w":31,"h":59},{"id":"S1-S-58","vaga":"S-58","apto":"410","extra":false,"tipo":"normal","x":431.5,"y":206.5,"w":31,"h":59},{"id":"S1-S-59","vaga":"S-59","apto":"408","extra":false,"tipo":"normal","x":431.5,"y":265.5,"w":31,"h":59},{"id":"S1-S-60","vaga":"S-60","apto":"501","extra":false,"tipo":"normal","x":462.5,"y":206.5,"w":31,"h":59},{"id":"S1-S-61","vaga":"S-61","apto":"501","extra":true,"tipo":"normal","x":462.5,"y":265.5,"w":31,"h":59},{"id":"S1-S-62","vaga":"S-62","apto":"401","extra":true,"tipo":"normal","x":493.5,"y":206.5,"w":31,"h":59},{"id":"S1-S-63","vaga":"S-63","apto":"401","extra":false,"tipo":"normal","x":493.5,"y":265.5,"w":31,"h":59},{"id":"S1-S-25","vaga":"S-25","apto":"305","extra":false,"tipo":"normal","x":71,"y":407.5,"w":31,"h":59},{"id":"S1-S-37","vaga":"S-37","apto":null,"extra":false,"tipo":"luso","x":113.5,"y":407.5,"w":31,"h":59,"uso":"LUSO"},{"id":"S1-S-36","vaga":"S-36","apto":null,"extra":false,"tipo":"luso","x":113.5,"y":466,"w":31,"h":59,"uso":"LUSO"},{"id":"S1-S-35","vaga":"S-35","apto":"605","extra":false,"tipo":"normal","x":144.5,"y":407,"w":31,"h":59},{"id":"S1-S-34","vaga":"S-34","apto":"308","extra":false,"tipo":"normal","x":144.5,"y":466,"w":31,"h":59},{"id":"S1-S-33","vaga":"S-33","apto":"504","extra":false,"tipo":"normal","x":175.5,"y":407,"w":31,"h":59},{"id":"S1-S-32","vaga":"S-32","apto":"312","extra":false,"tipo":"normal","x":175.5,"y":466,"w":31,"h":59},{"id":"S1-S-31","vaga":"S-31","apto":"810","extra":false,"tipo":"normal","x":206.5,"y":407,"w":31,"h":59},{"id":"S1-S-30","vaga":"S-30","apto":"808","extra":false,"tipo":"normal","x":206.5,"y":466,"w":31,"h":59},{"id":"S1-S-24","vaga":"S-24","apto":"104","extra":false,"tipo":"normal","x":242.5,"y":407,"w":31,"h":59},{"id":"S1-S-28","vaga":"S-28","apto":"102","extra":false,"tipo":"normal","x":242.5,"y":466,"w":31,"h":59},{"id":"S1-S-27","vaga":"S-27","apto":"106","extra":false,"tipo":"normal","x":273.5,"y":407,"w":31,"h":59},{"id":"S1-S-26","vaga":"S-26","apto":"108","extra":false,"tipo":"normal","x":273.5,"y":466,"w":31,"h":59},{"id":"S1-S-25-2","vaga":"S-25","apto":"110","extra":false,"tipo":"normal","x":304.5,"y":407,"w":31,"h":59},{"id":"S1-S-24-2","vaga":"S-24","apto":"112","extra":false,"tipo":"normal","x":304.5,"y":466,"w":31,"h":59},{"id":"S1-S-23","vaga":"S-23","apto":"404","extra":false,"tipo":"normal","x":351.5,"y":407,"w":31,"h":59},{"id":"S1-S-22","vaga":"S-22","apto":"402","extra":false,"tipo":"normal","x":351.5,"y":466,"w":31,"h":59},{"id":"S1-S-21","vaga":"S-21","apto":"1003","extra":false,"tipo":"normal","x":382.5,"y":407,"w":31,"h":59},{"id":"S1-S-20","vaga":"S-20","apto":"1001","extra":false,"tipo":"normal","x":382.5,"y":466,"w":31,"h":59},{"id":"S1-S-19","vaga":"S-19","apto":"101","extra":false,"tipo":"normal","x":451.5,"y":407,"w":31,"h":59},{"id":"S1-S-18","vaga":"S-18","apto":"103","extra":false,"tipo":"normal","x":451.5,"y":466,"w":31,"h":59},{"id":"S1-S-17","vaga":"S-17","apto":"105","extra":false,"tipo":"normal","x":482.5,"y":407,"w":31,"h":59},{"id":"S1-S-16","vaga":"S-16","apto":"107","extra":false,"tipo":"normal","x":482.5,"y":466,"w":31,"h":59},{"id":"S1-S-15","vaga":"S-15","apto":"109","extra":false,"tipo":"normal","x":513.5,"y":407,"w":31,"h":59},{"id":"S1-S-14","vaga":"S-14","apto":"111","extra":false,"tipo":"normal","x":513.5,"y":466,"w":31,"h":59},{"id":"S1-S-13","vaga":"S-13","apto":"708","extra":false,"tipo":"normal","x":554.5,"y":407,"w":31,"h":59},{"id":"S1-S-12","vaga":"S-12","apto":"710","extra":false,"tipo":"normal","x":554.5,"y":466,"w":31,"h":59},{"id":"S1-S-11","vaga":"S-11","apto":"707","extra":false,"tipo":"normal","x":585.5,"y":407,"w":31,"h":59},{"id":"S1-S-10","vaga":"S-10","apto":"709","extra":false,"tipo":"normal","x":585.5,"y":466,"w":31,"h":59},{"id":"S1-S-01","vaga":"S-01","apto":"405","extra":false,"tipo":"normal","x":709,"y":238,"w":59,"h":31},{"id":"S1-S-02","vaga":"S-02","apto":"407","extra":false,"tipo":"normal","x":709,"y":269,"w":59,"h":31},{"id":"S1-S-03","vaga":"S-03","apto":"405","extra":true,"tipo":"normal","x":709,"y":300,"w":59,"h":31},{"id":"S1-S-04","vaga":"S-04","apto":"706","extra":false,"tipo":"normal","x":709,"y":331,"w":59,"h":31},{"id":"S1-S-05","vaga":"S-05","apto":"711","extra":false,"tipo":"normal","x":709,"y":362,"w":59,"h":31},{"id":"S1-S-06","vaga":"S-06","apto":"703","extra":false,"tipo":"normal","x":709,"y":393,"w":59,"h":31},{"id":"S1-S-07","vaga":"S-07","apto":"712","extra":false,"tipo":"normal","x":709,"y":424,"w":59,"h":31},{"id":"S1-S-08","vaga":"S-08","apto":"705","extra":false,"tipo":"normal","x":709,"y":455,"w":59,"h":31}]},{"id":"T","nome":"Térreo","viewBox":"177.6 302 1248.8 600.5","escala":1.8,"decor":[{"t":"outline","x":366,"y":321,"w":1046,"h":567.1},{"t":"room","x":870,"y":330,"w":290,"h":185,"label":"RECEPÇÃO","id":"T-d2"},{"t":"text","x":1340,"y":450,"txt":"ENTRADA DE VEÍCULOS","rot":true,"size":14},{"t":"text","x":262,"y":338,"txt":"FORA DO PRÉDIO","size":12},{"t":"room","x":192,"y":357,"w":98,"h":43,"label":"FORA DO PRÉDIO","nosplit":true,"size":4.6,"fora":true,"id":"T-d5"},{"t":"room","x":192,"y":400,"w":98,"h":43,"label":"FORA DO PRÉDIO","nosplit":true,"size":4.6,"fora":true,"id":"T-d6"},{"t":"room","x":192,"y":443,"w":98,"h":40,"label":"FORA DO PRÉDIO","nosplit":true,"size":4.6,"fora":true,"id":"T-d7"},{"t":"room","x":192,"y":483,"w":98,"h":42,"label":"FORA DO PRÉDIO","nosplit":true,"size":4.6,"fora":true,"id":"T-d8"},{"t":"room","x":192,"y":525,"w":98,"h":42,"label":"FORA DO PRÉDIO","nosplit":true,"size":4.6,"fora":true,"id":"T-d9"},{"t":"room","x":192,"y":567,"w":98,"h":42,"label":"FORA DO PRÉDIO","nosplit":true,"size":4.6,"fora":true,"id":"T-d10"},{"t":"room","x":192,"y":609,"w":98,"h":44,"label":"FORA DO PRÉDIO","nosplit":true,"size":4.6,"fora":true,"id":"T-d11"},{"t":"room","x":192,"y":653,"w":98,"h":43,"label":"FORA DO PRÉDIO","nosplit":true,"size":4.6,"fora":true,"id":"T-d12"},{"t":"room","x":192,"y":696,"w":98,"h":42,"label":"FORA DO PRÉDIO","nosplit":true,"size":4.6,"fora":true,"id":"T-d13"},{"t":"room","x":192,"y":738,"w":98,"h":41,"label":"FORA DO PRÉDIO","nosplit":true,"size":4.6,"fora":true,"id":"T-d14"},{"t":"room","x":192,"y":779,"w":98,"h":42,"label":"FORA DO PRÉDIO","nosplit":true,"size":4.6,"fora":true,"id":"T-d15"},{"t":"room","x":375,"y":330,"w":155,"h":99,"label":"LOJA 01","nosplit":true,"size":6.4,"id":"T-d16"},{"t":"room","x":375,"y":429,"w":155,"h":100,"label":"LOJA 01","nosplit":true,"size":6.4,"id":"T-d17"},{"t":"room","x":376,"y":529,"w":155,"h":68,"label":"LOJA 01","nosplit":true,"size":6.4,"id":"T-d18"},{"t":"room","x":530,"y":330,"w":114,"h":185,"label":"LOJA 01","nosplit":true,"size":6.4,"id":"T-d19"},{"t":"room","x":644,"y":330,"w":112,"h":185,"label":"LOJA 01","nosplit":true,"size":6.4,"id":"T-d20"},{"t":"room","x":756,"y":330,"w":114,"h":185,"label":"LOJA 01","nosplit":true,"size":6.4,"id":"T-d21"},{"t":"room","x":543.7,"y":652.9,"w":339,"h":103,"label":"RAMPA","nosplit":true,"size":6.4,"id":"T-d22","dir":"w","sobe":"G1"},{"t":"portao","id":"T-PORTAO1","x":1301.4,"y":317.4,"w":72,"h":12,"label":"PORTÃO"},{"t":"pista","id":"T-d24","x":882.4,"y":356.9,"w":460,"h":358.7,"lw":37.6,"pts":[{"x":460,"y":0},{"x":458.6,"y":175.8},{"x":457.1,"y":298.2},{"x":350.2,"y":302.4},{"x":123.7,"y":299.6},{"x":123.7,"y":317.9},{"x":122.3,"y":358.7},{"x":0,"y":354.5}]}],"vagas":[{"id":"T-LJ01","vaga":null,"apto":null,"extra":false,"tipo":"loja","x":552.8,"y":785.1,"w":85,"h":47,"reservada":"LOJA 01"},{"id":"T-LJ02","vaga":null,"apto":null,"extra":false,"tipo":"loja","x":552.8,"y":832.1,"w":85,"h":47,"reservada":"LOJA 01"},{"id":"T-LJ03","vaga":null,"apto":null,"extra":false,"tipo":"loja","x":637.8,"y":785.1,"w":85,"h":47,"reservada":"LOJA 01"},{"id":"T-LJ04","vaga":null,"apto":null,"extra":false,"tipo":"loja","x":722.8,"y":785.1,"w":85,"h":47,"reservada":"LOJA 01"},{"id":"T-LJ05","vaga":null,"apto":null,"extra":false,"tipo":"loja","x":637.8,"y":832.1,"w":85,"h":47,"reservada":"LOJA 01"},{"id":"T-LJ06","vaga":null,"apto":null,"extra":false,"tipo":"loja","x":722.8,"y":832.1,"w":85,"h":47,"reservada":"LOJA 01"},{"id":"T-ap701","vaga":null,"apto":"701","extra":false,"tipo":"normal","x":870,"y":520,"w":47,"h":85},{"id":"T-ap704","vaga":null,"apto":"704","extra":false,"tipo":"normal","x":917,"y":520,"w":47,"h":85},{"id":"T-ap702","vaga":null,"apto":"702","extra":false,"tipo":"normal","x":964,"y":520,"w":47,"h":85},{"id":"T-ap305","vaga":null,"apto":"305","extra":false,"tipo":"normal","x":1226.3,"y":512,"w":47,"h":85},{"id":"T-ap1009E","vaga":null,"apto":"1009","extra":true,"tipo":"normal","x":1179.3,"y":512,"w":47,"h":85},{"id":"T-ap611","vaga":null,"apto":"611","extra":false,"tipo":"normal","x":1062,"y":700,"w":47,"h":85},{"id":"T-ap607","vaga":null,"apto":"607","extra":false,"tipo":"normal","x":1109,"y":700,"w":47,"h":85},{"id":"T-ap502","vaga":null,"apto":"502","extra":false,"tipo":"normal","x":1168,"y":700,"w":47,"h":85},{"id":"T-ap612","vaga":null,"apto":"612","extra":false,"tipo":"normal","x":1215,"y":700,"w":47,"h":85},{"id":"T-ap1004","vaga":null,"apto":"1004","extra":false,"tipo":"normal","x":1262,"y":700,"w":47,"h":85},{"id":"T-ap509","vaga":null,"apto":"509","extra":false,"tipo":"normal","x":1309,"y":700,"w":47,"h":85},{"id":"T-ap603","vaga":null,"apto":"603","extra":false,"tipo":"normal","x":1356,"y":700,"w":47,"h":85},{"id":"T-ap611E","vaga":null,"apto":"611","extra":true,"tipo":"normal","x":1062,"y":785,"w":47,"h":85},{"id":"T-ap609","vaga":null,"apto":"609","extra":false,"tipo":"normal","x":1109,"y":785,"w":47,"h":85},{"id":"T-ap306","vaga":null,"apto":"306","extra":false,"tipo":"normal","x":1168,"y":785,"w":47,"h":85},{"id":"T-ap612E","vaga":null,"apto":"612","extra":true,"tipo":"normal","x":1215,"y":785,"w":47,"h":85},{"id":"T-ap1002","vaga":null,"apto":"1002","extra":false,"tipo":"normal","x":1262,"y":785,"w":47,"h":85},{"id":"T-ap601","vaga":null,"apto":"601","extra":false,"tipo":"normal","x":1309,"y":785,"w":47,"h":85},{"id":"T-ap201","vaga":null,"apto":"201","extra":false,"tipo":"normal","x":1356,"y":785,"w":47,"h":85},{"id":"T-ap905E","vaga":null,"apto":"905","extra":true,"tipo":"normal","x":921,"y":785,"w":47,"h":85},{"id":"T-ap907E","vaga":null,"apto":"907","extra":true,"tipo":"normal","x":968,"y":785,"w":47,"h":85},{"id":"T-ap908E","vaga":null,"apto":"908","extra":true,"tipo":"normal","x":1015,"y":785,"w":47,"h":85}]},{"id":"G1","nome":"G1","viewBox":"97 67 484 652","escala":1,"decor":[{"t":"outline","x":105,"y":75,"w":468,"h":636},{"t":"room","x":110,"y":80,"w":93,"h":98,"label":"ADMINISTRAÇÃO","id":"G1-d2"},{"t":"core","x":203,"y":80,"w":126,"h":36,"label":"Elevadores","id":"G1-d3"},{"t":"core","x":329,"y":80,"w":52,"h":62,"label":"Escada","id":"G1-d4"},{"t":"hatch","x":463,"y":319,"w":103,"h":267,"label":"Rampa","id":"G1-d5","dir":"s","sobe":"G2"},{"t":"pista","id":"G1-d6","x":240.3,"y":275.3,"w":279.4,"h":390,"lw":35.2,"pts":[{"x":279.4,"y":329},{"x":273.7,"y":353.8},{"x":272.7,"y":385.2},{"x":225,"y":390},{"x":176.4,"y":390},{"x":120.1,"y":384.3},{"x":3.8,"y":386.2},{"x":2.9,"y":296.6},{"x":1.9,"y":224.1},{"x":0,"y":185},{"x":1,"y":154.5},{"x":2.9,"y":94.4},{"x":5.7,"y":20},{"x":7.6,"y":0.9},{"x":155.4,"y":1.9},{"x":277.5,"y":0},{"x":279.4,"y":22.9}]}],"vagas":[{"id":"G1-PCD","vaga":"PCD","apto":null,"extra":false,"tipo":"pcd","x":110,"y":178,"w":80,"h":44},{"id":"G1-S-11","vaga":"S-11","apto":"503","extra":false,"tipo":"normal","x":110,"y":222,"w":80,"h":44},{"id":"G1-S-10","vaga":"S-10","apto":"209","extra":false,"tipo":"normal","x":110,"y":266,"w":80,"h":44},{"id":"G1-S-09","vaga":"S-09","apto":"304","extra":false,"tipo":"normal","x":110,"y":310,"w":80,"h":44},{"id":"G1-S-08","vaga":"S-08","apto":"509","extra":false,"tipo":"normal","x":110,"y":354,"w":80,"h":44},{"id":"G1-S-07","vaga":"S-07","apto":"206","extra":false,"tipo":"normal","x":110,"y":398,"w":80,"h":44},{"id":"G1-S-06","vaga":"S-06","apto":"807","extra":false,"tipo":"normal","x":110,"y":442,"w":80,"h":44},{"id":"G1-S-05","vaga":"S-05","apto":"809","extra":false,"tipo":"normal","x":110,"y":486,"w":80,"h":44},{"id":"G1-S-04","vaga":"S-04","apto":"811","extra":false,"tipo":"normal","x":110,"y":530,"w":80,"h":44},{"id":"G1-S-03","vaga":"S-03","apto":"510","extra":false,"tipo":"normal","x":110,"y":574,"w":80,"h":44},{"id":"G1-S-02","vaga":"S-02","apto":"812","extra":false,"tipo":"normal","x":110,"y":618,"w":80,"h":44},{"id":"G1-S-01","vaga":"S-01","apto":"503","extra":true,"tipo":"normal","x":110,"y":662,"w":80,"h":44},{"id":"G1-S-18","vaga":"S-18","apto":"508","extra":false,"tipo":"normal","x":294.5,"y":325,"w":80,"h":44},{"id":"G1-S-17","vaga":"S-17","apto":"211","extra":false,"tipo":"normal","x":294.5,"y":369,"w":80,"h":44},{"id":"G1-S-16","vaga":"S-16","apto":"207","extra":false,"tipo":"normal","x":294.5,"y":413,"w":80,"h":44},{"id":"G1-S-15","vaga":"S-15","apto":"310","extra":false,"tipo":"normal","x":294.5,"y":457,"w":80,"h":44},{"id":"G1-S-14","vaga":"S-14","apto":"412","extra":false,"tipo":"normal","x":294.5,"y":501,"w":80,"h":44},{"id":"G1-S-13","vaga":"S-13","apto":"403","extra":false,"tipo":"normal","x":294.5,"y":545,"w":80,"h":44},{"id":"G1-S-24","vaga":"S-24","apto":"911","extra":false,"tipo":"normal","x":374.5,"y":325,"w":44,"h":80},{"id":"G1-S-22","vaga":"S-22","apto":"909","extra":false,"tipo":"normal","x":418.5,"y":325,"w":44,"h":80},{"id":"G1-S-23","vaga":"S-23","apto":"912","extra":false,"tipo":"normal","x":374.5,"y":405,"w":44,"h":80},{"id":"G1-S-21","vaga":"S-21","apto":"910","extra":false,"tipo":"normal","x":418.5,"y":405,"w":44,"h":80},{"id":"G1-S-20","vaga":"S-20","apto":"412","extra":true,"tipo":"normal","x":374.5,"y":509,"w":44,"h":80},{"id":"G1-S-19","vaga":"S-19","apto":"311","extra":true,"tipo":"normal","x":418.5,"y":509,"w":44,"h":80},{"id":"G1-S-33","vaga":"S-33","apto":"906","extra":true,"tipo":"normal","x":301,"y":196,"w":80,"h":44},{"id":"G1-S-31","vaga":"S-31","apto":"901","extra":false,"tipo":"normal","x":381,"y":80,"w":44,"h":80},{"id":"G1-S-32","vaga":"S-32","apto":"902","extra":false,"tipo":"normal","x":381,"y":160,"w":44,"h":80},{"id":"G1-S-29","vaga":"S-29","apto":"904","extra":false,"tipo":"normal","x":425,"y":80,"w":44,"h":80},{"id":"G1-S-30","vaga":"S-30","apto":"903","extra":false,"tipo":"normal","x":425,"y":160,"w":44,"h":80},{"id":"G1-S-27","vaga":"S-27","apto":"905","extra":false,"tipo":"normal","x":480,"y":80,"w":44,"h":80},{"id":"G1-S-28","vaga":"S-28","apto":"906","extra":false,"tipo":"normal","x":480,"y":160,"w":44,"h":80},{"id":"G1-S-25","vaga":"S-25","apto":"907","extra":false,"tipo":"normal","x":524,"y":80,"w":44,"h":80},{"id":"G1-S-26","vaga":"S-26","apto":"908","extra":false,"tipo":"normal","x":524,"y":160,"w":44,"h":80}]},{"id":"G2","nome":"G2","viewBox":"90 67 503 654","escala":1,"decor":[{"t":"outline","x":98,"y":75,"w":487,"h":638},{"t":"room","x":103,"y":80,"w":95,"h":100,"label":"REFEITÓRIO FUNCIONÁRIOS","id":"G2-d2"},{"t":"core","x":198,"y":80,"w":118,"h":37,"label":"Elevadores","id":"G2-d3"},{"t":"core","x":316,"y":80,"w":60,"h":62,"label":"Escada","id":"G2-d4"},{"t":"hatch","x":467,"y":329,"w":113,"h":206,"label":"Rampa","id":"G2-d5","dir":"s","sobe":"G3"},{"t":"pista","id":"G2-d6","x":298,"y":270.2,"w":235.2,"h":394,"lw":35.2,"pts":[{"x":232.4,"y":271.6},{"x":235.2,"y":319.4},{"x":235.2,"y":392.1},{"x":233.3,"y":394},{"x":162.6,"y":391.1},{"x":1,"y":392.1},{"x":0,"y":389.2},{"x":1.9,"y":296.5},{"x":9.6,"y":127.2},{"x":13.4,"y":0},{"x":226.6,"y":0},{"x":225.7,"y":23},{"x":226.6,"y":48.8}]}],"vagas":[{"id":"G2-S-23","vaga":"S-23","apto":"212","extra":false,"tipo":"normal","x":103,"y":180,"w":80,"h":44},{"id":"G2-S-24","vaga":"S-24","apto":"210","extra":false,"tipo":"normal","x":183,"y":180,"w":80,"h":44},{"id":"G2-S-21","vaga":"S-21","apto":"411","extra":true,"tipo":"normal","x":103,"y":224,"w":80,"h":44},{"id":"G2-S-19","vaga":"S-19","apto":"205","extra":true,"tipo":"normal","x":103,"y":268,"w":80,"h":44},{"id":"G2-S-17","vaga":"S-17","apto":"311","extra":false,"tipo":"normal","x":103,"y":312,"w":80,"h":44},{"id":"G2-S-15","vaga":"S-15","apto":"1011","extra":false,"tipo":"normal","x":103,"y":356,"w":80,"h":44},{"id":"G2-S-13","vaga":"S-13","apto":"1009","extra":false,"tipo":"normal","x":103,"y":400,"w":80,"h":44},{"id":"G2-S-11","vaga":"S-11","apto":"1007","extra":false,"tipo":"normal","x":103,"y":444,"w":80,"h":44},{"id":"G2-S-09","vaga":"S-09","apto":"512","extra":true,"tipo":"normal","x":103,"y":488,"w":80,"h":44},{"id":"G2-S-07","vaga":"S-07","apto":"1005","extra":false,"tipo":"normal","x":103,"y":532,"w":80,"h":44},{"id":"G2-S-05","vaga":"S-05","apto":"1012","extra":false,"tipo":"normal","x":103,"y":576,"w":80,"h":44},{"id":"G2-S-03","vaga":"S-03","apto":"803","extra":false,"tipo":"normal","x":103,"y":620,"w":80,"h":44},{"id":"G2-S-01","vaga":"S-01","apto":"804","extra":false,"tipo":"normal","x":103,"y":664,"w":80,"h":44},{"id":"G2-S-22","vaga":"S-22","apto":"411","extra":false,"tipo":"normal","x":183,"y":224,"w":80,"h":44},{"id":"G2-S-20","vaga":"S-20","apto":"205","extra":false,"tipo":"normal","x":183,"y":268,"w":80,"h":44},{"id":"G2-S-18","vaga":"S-18","apto":"309","extra":false,"tipo":"normal","x":183,"y":312,"w":80,"h":44},{"id":"G2-S-16","vaga":"S-16","apto":"1011","extra":true,"tipo":"normal","x":183,"y":356,"w":80,"h":44},{"id":"G2-S-14","vaga":"S-14","apto":"1009","extra":true,"tipo":"normal","x":183,"y":400,"w":80,"h":44},{"id":"G2-S-12","vaga":"S-12","apto":"1007","extra":true,"tipo":"normal","x":183,"y":444,"w":80,"h":44},{"id":"G2-S-10","vaga":"S-10","apto":"512","extra":false,"tipo":"normal","x":183,"y":488,"w":80,"h":44},{"id":"G2-S-08","vaga":"S-08","apto":"1005","extra":true,"tipo":"normal","x":183,"y":532,"w":80,"h":44},{"id":"G2-S-06","vaga":"S-06","apto":"202","extra":false,"tipo":"normal","x":183,"y":576,"w":80,"h":44},{"id":"G2-S-04","vaga":"S-04","apto":"801","extra":false,"tipo":"normal","x":183,"y":620,"w":80,"h":44},{"id":"G2-S-02","vaga":"S-02","apto":"802","extra":false,"tipo":"normal","x":183,"y":664,"w":80,"h":44},{"id":"G2-S-30","vaga":"S-30","apto":"1010","extra":false,"tipo":"normal","x":340,"y":320,"w":80,"h":44},{"id":"G2-S-29","vaga":"S-29","apto":"208","extra":false,"tipo":"normal","x":340,"y":364,"w":80,"h":44},{"id":"G2-S-28","vaga":"S-28","apto":"506","extra":false,"tipo":"normal","x":340,"y":408,"w":80,"h":44},{"id":"G2-S-27","vaga":"S-27","apto":"1008","extra":false,"tipo":"normal","x":340,"y":452,"w":80,"h":44},{"id":"G2-S-26","vaga":"S-26","apto":"204","extra":false,"tipo":"normal","x":340,"y":496,"w":80,"h":44},{"id":"G2-S-25","vaga":"S-25","apto":"203","extra":false,"tipo":"normal","x":340,"y":540,"w":80,"h":44},{"id":"G2-S-33","vaga":"S-33","apto":"409","extra":false,"tipo":"normal","x":420,"y":320,"w":44,"h":80},{"id":"G2-S-31","vaga":"S-31","apto":"406","extra":false,"tipo":"normal","x":420,"y":400,"w":44,"h":80},{"id":"G2-S-32","vaga":"S-32","apto":"805","extra":false,"tipo":"normal","x":420,"y":480,"w":44,"h":80},{"id":"G2-S-34","vaga":"S-34","apto":"903","extra":true,"tipo":"normal","x":376,"y":80,"w":44,"h":80},{"id":"G2-S-35","vaga":"S-35","apto":"904","extra":true,"tipo":"normal","x":376,"y":160,"w":44,"h":80},{"id":"G2-S-36","vaga":"S-36","apto":"901","extra":true,"tipo":"normal","x":420,"y":80,"w":44,"h":80},{"id":"G2-S-37","vaga":"S-37","apto":"902","extra":true,"tipo":"normal","x":420,"y":160,"w":44,"h":80},{"id":"G2-S-38","vaga":"S-38","apto":"602","extra":false,"tipo":"normal","x":464,"y":80,"w":44,"h":80},{"id":"G2-S-39","vaga":"S-39","apto":"604","extra":false,"tipo":"normal","x":464,"y":160,"w":44,"h":80},{"id":"G2-S-40","vaga":"S-40","apto":"307","extra":false,"tipo":"normal","x":508,"y":80,"w":44,"h":80},{"id":"G2-S-41","vaga":"S-41","apto":"606","extra":false,"tipo":"normal","x":508,"y":160,"w":44,"h":80}]},{"id":"G3","nome":"G3","viewBox":"72 33 517 670","escala":1,"decor":[{"t":"outline","x":80,"y":41,"w":501,"h":654},{"t":"room","x":85,"y":46,"w":92,"h":98,"label":"MONITORAMENTO","id":"G3-d2"},{"t":"core","x":175,"y":46,"w":141,"h":42,"label":"Elevadores","id":"G3-d3"},{"t":"core","x":317,"y":46,"w":56,"h":56,"label":"Escada","id":"G3-d4"},{"t":"hatch","x":466,"y":304,"w":110,"h":282,"label":"Rampa","id":"G3-d5","dir":"s"},{"t":"pista","id":"G3-d6","x":288,"y":240.5,"w":238.5,"h":426.2,"lw":35.2,"pts":[{"x":238.5,"y":352.9},{"x":234.6,"y":426.2},{"x":94.8,"y":414.5},{"x":21.5,"y":414.5},{"x":6.8,"y":418.4},{"x":7.8,"y":345.1},{"x":0,"y":279.6},{"x":0,"y":224.8},{"x":4.9,"y":184.8},{"x":7.8,"y":69.4},{"x":10.8,"y":31.3},{"x":16.6,"y":2},{"x":18.6,"y":0},{"x":231.7,"y":1}]}],"vagas":[{"id":"G3-S-23","vaga":"S-23","apto":null,"extra":false,"tipo":"luso","x":85,"y":148,"w":80,"h":44,"uso":"LUSO"},{"id":"G3-S-24","vaga":"S-24","apto":null,"extra":false,"tipo":"luso","x":165,"y":148,"w":80,"h":44,"uso":"LUSO"},{"id":"G3-S-21","vaga":"S-21","apto":null,"extra":false,"tipo":"luso","x":85,"y":206,"w":80,"h":44,"uso":"LUSO"},{"id":"G3-S-19","vaga":"S-19","apto":null,"extra":false,"tipo":"luso","x":85,"y":250,"w":80,"h":44,"uso":"LUSO"},{"id":"G3-S-17","vaga":"S-17","apto":null,"extra":false,"tipo":"luso","x":85,"y":294,"w":80,"h":44,"uso":"LUSO"},{"id":"G3-S-15","vaga":"S-15","apto":null,"extra":false,"tipo":"luso","x":85,"y":338,"w":80,"h":44,"uso":"LUSO"},{"id":"G3-S-13","vaga":"S-13","apto":null,"extra":false,"tipo":"luso","x":85,"y":382,"w":80,"h":44,"uso":"LUSO"},{"id":"G3-S-11","vaga":"S-11","apto":null,"extra":false,"tipo":"luso","x":85,"y":426,"w":80,"h":44,"uso":"LUSO"},{"id":"G3-S-09","vaga":"S-09","apto":null,"extra":false,"tipo":"luso","x":85,"y":470,"w":80,"h":44,"uso":"LUSO"},{"id":"G3-S-07","vaga":"S-07","apto":null,"extra":false,"tipo":"luso","x":85,"y":514,"w":80,"h":44,"uso":"LUSO"},{"id":"G3-S-05","vaga":"S-05","apto":null,"extra":false,"tipo":"luso","x":85,"y":558,"w":80,"h":44,"uso":"LUSO"},{"id":"G3-S-03","vaga":"S-03","apto":null,"extra":false,"tipo":"luso","x":85,"y":602,"w":80,"h":44,"uso":"LUSO"},{"id":"G3-S-01","vaga":"S-01","apto":null,"extra":false,"tipo":"luso","x":85,"y":646,"w":80,"h":44,"uso":"LUSO"},{"id":"G3-S-22","vaga":"S-22","apto":null,"extra":false,"tipo":"luso","x":165,"y":206,"w":80,"h":44,"uso":"LUSO"},{"id":"G3-S-20","vaga":"S-20","apto":null,"extra":false,"tipo":"luso","x":165,"y":250,"w":80,"h":44,"uso":"LUSO"},{"id":"G3-S-18","vaga":"S-18","apto":null,"extra":false,"tipo":"luso","x":165,"y":294,"w":80,"h":44,"uso":"LUSO"},{"id":"G3-S-16","vaga":"S-16","apto":null,"extra":false,"tipo":"luso","x":165,"y":338,"w":80,"h":44,"uso":"LUSO"},{"id":"G3-S-14","vaga":"S-14","apto":null,"extra":false,"tipo":"luso","x":165,"y":382,"w":80,"h":44,"uso":"LUSO"},{"id":"G3-S-12","vaga":"S-12","apto":null,"extra":false,"tipo":"luso","x":165,"y":426,"w":80,"h":44,"uso":"LUSO"},{"id":"G3-S-10","vaga":"S-10","apto":null,"extra":false,"tipo":"luso","x":165,"y":470,"w":80,"h":44,"uso":"LUSO"},{"id":"G3-S-08","vaga":"S-08","apto":null,"extra":false,"tipo":"luso","x":165,"y":514,"w":80,"h":44,"uso":"LUSO"},{"id":"G3-S-06","vaga":"S-06","apto":null,"extra":false,"tipo":"luso","x":165,"y":558,"w":80,"h":44,"uso":"LUSO"},{"id":"G3-S-04","vaga":"S-04","apto":null,"extra":false,"tipo":"luso","x":165,"y":602,"w":80,"h":44,"uso":"LUSO"},{"id":"G3-S-02","vaga":"S-02","apto":null,"extra":false,"tipo":"luso","x":165,"y":646,"w":80,"h":44,"uso":"LUSO"},{"id":"G3-S-30","vaga":"S-30","apto":null,"extra":false,"tipo":"luso","x":339,"y":298,"w":80,"h":44,"uso":"LUSO"},{"id":"G3-S-29","vaga":"S-29","apto":null,"extra":false,"tipo":"luso","x":339,"y":342,"w":80,"h":44,"uso":"LUSO"},{"id":"G3-S-28","vaga":"S-28","apto":null,"extra":false,"tipo":"luso","x":339,"y":386,"w":80,"h":44,"uso":"LUSO"},{"id":"G3-S-27","vaga":"S-27","apto":null,"extra":false,"tipo":"luso","x":339,"y":430,"w":80,"h":44,"uso":"LUSO"},{"id":"G3-S-26","vaga":"S-26","apto":null,"extra":false,"tipo":"luso","x":339,"y":474,"w":80,"h":44,"uso":"LUSO"},{"id":"G3-S-25","vaga":"S-25","apto":null,"extra":false,"tipo":"luso","x":339,"y":518,"w":80,"h":44,"uso":"LUSO"},{"id":"G3-S-33","vaga":"S-33","apto":null,"extra":false,"tipo":"luso","x":419,"y":298,"w":44,"h":80,"uso":"LUSO"},{"id":"G3-S-31","vaga":"S-31","apto":null,"extra":false,"tipo":"luso","x":419,"y":378,"w":44,"h":80,"uso":"LUSO"},{"id":"G3-S-32","vaga":"S-32","apto":null,"extra":false,"tipo":"luso","x":419,"y":458,"w":44,"h":80,"uso":"LUSO"},{"id":"G3-S-40","vaga":"S-40","apto":null,"extra":false,"tipo":"luso","x":373,"y":46,"w":44,"h":80,"uso":"LUSO"},{"id":"G3-S-41","vaga":"S-41","apto":null,"extra":false,"tipo":"luso","x":373,"y":126,"w":44,"h":80,"uso":"LUSO"},{"id":"G3-S-38","vaga":"S-38","apto":null,"extra":false,"tipo":"luso","x":417,"y":46,"w":44,"h":80,"uso":"LUSO"},{"id":"G3-S-39","vaga":"S-39","apto":null,"extra":false,"tipo":"luso","x":417,"y":126,"w":44,"h":80,"uso":"LUSO"},{"id":"G3-S-36","vaga":"S-36","apto":null,"extra":false,"tipo":"luso","x":468,"y":46,"w":44,"h":80,"uso":"LUSO"},{"id":"G3-S-37","vaga":"S-37","apto":null,"extra":false,"tipo":"luso","x":468,"y":126,"w":44,"h":80,"uso":"LUSO"},{"id":"G3-S-34","vaga":"S-34","apto":null,"extra":false,"tipo":"luso","x":512,"y":46,"w":44,"h":80,"uso":"LUSO"},{"id":"G3-S-35","vaga":"S-35","apto":null,"extra":false,"tipo":"luso","x":512,"y":126,"w":44,"h":80,"uso":"LUSO"}]}];

  const ORIGINAL = JSON.stringify(GARAGENS);
  const VERSAO = (function (t) { let h = 0; for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; return t.length + '-' + (h >>> 0); })(ORIGINAL);
  const CHAVE = 'garagens-rascunho-' + VERSAO;

  function todasVagas() {
    const out = [];
    GARAGENS.forEach(g => g.vagas.forEach(v => out.push(Object.assign({ garagem: g.id, garagemNome: g.nome }, v))));
    return out;
  }
  function achar(id) { return todasVagas().find(v => v.id === id) || null; }

  const api = { GARAGENS, todasVagas, achar };
  if (typeof document === 'undefined') return api;

  /* ------------------------------------------------------------------ UI */
  const NS = 'http://www.w3.org/2000/svg';
  const CSS = `
  .gr{--b900:#e2ecff;--b700:#3b82f6;--b600:#2563eb;--b500:#3b82f6;--b300:#3a5a96;--b200:#22335a;--b100:#1a2744;--b50:#0f1830;
    font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--b900);max-width:1000px;margin:0 auto;padding:16px}
  .gr *{box-sizing:border-box}
  .gr-card{background:#0d1526;border:1px solid var(--b200);border-radius:18px;box-shadow:0 10px 40px rgba(0,0,0,.5);overflow:hidden}
  .gr-top{display:flex;gap:10px;align-items:center;flex-wrap:wrap;padding:14px 16px;background:linear-gradient(135deg,#14275a,#1d4ed8);color:#fff}
  .gr-title{font-weight:700;font-size:18px;margin-right:auto;display:flex;align-items:center;gap:8px}
  .gr-count{font-size:12px;background:rgba(255,255,255,.15);padding:4px 10px;border-radius:99px}
  .gr-nav{display:flex;gap:6px;align-items:center}
  .gr button{font:inherit;cursor:pointer}
  .gr-arrow{width:36px;height:36px;border-radius:10px;border:0;background:rgba(255,255,255,.15);color:#fff;font-size:18px;line-height:1}
  .gr-arrow:hover{background:rgba(255,255,255,.3)}
  .gr-select{appearance:none;-webkit-appearance:none;border:1px solid #3a5a96;border-radius:10px;padding:9px 38px 9px 14px;font:600 15px inherit;font-family:inherit;color:#e2ecff;cursor:pointer;min-width:150px;
    background:#0f1830 url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='8'><path d='M1 1l5 5 5-5' fill='none' stroke='%2393c5fd' stroke-width='2'/></svg>") no-repeat right 14px center}
  .gr-select option{background:#0f1830;color:#e2ecff}
  .gr-stage{background:radial-gradient(circle at 30% 0,#101c38,#080e1c);padding:12px}
  .gr-svg{display:block;width:100%;height:auto;max-height:76vh;margin:0 auto}
  .gr-vaga{cursor:pointer;outline:none}
  .gr-vaga rect.c{fill:#16233f;stroke:#3a5a96;stroke-width:1;transition:fill .12s,stroke .12s}
  .gr-vaga:hover rect.c{fill:#1f3260;stroke:#60a5fa}
  .gr-vaga.ocupada rect.c,.gr-vaga.ocupada:hover rect.c{fill:var(--b600);stroke:#60a5fa}
  .gr-vaga.ocupada:hover rect.c{fill:#1d4ed8}
  .gr-vaga.sel rect.c{stroke:#fbbf24;stroke-width:2.4;filter:drop-shadow(0 0 4px rgba(251,191,36,.7))}
  .gr-vaga text{pointer-events:none;text-anchor:middle;dominant-baseline:central;fill:#e2ecff;font-family:system-ui,sans-serif}
  .gr-vaga .l1{fill:#8fb0e6;font-weight:400}
  .gr-vaga .l2{font-weight:400}
  .gr-vaga .l3{fill:#8fb0e6;font-weight:400}
  .gr .badge circle{fill:#f59e0b;stroke:#0d1526;stroke-width:.8}.gr .badge text{fill:#fff;font-weight:400;text-anchor:middle;dominant-baseline:central;font-family:system-ui,sans-serif}
  .gr-vaga.ocupada .l1,.gr-vaga.ocupada .l3{fill:#cfe0ff}
  .gr-vaga .plate{font-weight:400;letter-spacing:.02em}
  .gr-vaga .pill{fill:#fff;opacity:.16}
  .gr-bar{display:flex;gap:14px;flex-wrap:wrap;padding:10px 16px;border-top:1px solid var(--b200);font-size:12px;color:#9db4de;background:#0b1326}
  .gr-bar i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:5px;vertical-align:-2px;border:1px solid #3a5a96;background:#16233f}
  .gr-panel{display:flex;gap:12px;align-items:center;flex-wrap:wrap;padding:14px 16px;border-top:1px solid var(--b200)}
  .gr-info{flex:1;min-width:220px}
  .gr-info b{font-size:16px}.gr-info small{display:block;color:#8fb0e6;margin-top:2px}
  .gr-in{border:1.5px solid var(--b300);border-radius:10px;padding:9px 12px;font:700 15px ui-monospace,Menlo,Consolas,monospace;text-transform:uppercase;letter-spacing:.08em;width:150px;color:#e2ecff;background:#0f1830}
  .gr-in::placeholder{color:#4a638f}
  .gr-in:focus{outline:none;border-color:#60a5fa;box-shadow:0 0 0 3px rgba(96,165,250,.2)}
  .gr-btn{border:0;border-radius:10px;padding:10px 14px;font-weight:600;background:var(--b600);color:#fff}
  .gr-btn:hover{background:#1d4ed8}.gr-btn.sec{background:#1a2744;color:#9ec5ff}.gr-btn.sec:hover{background:#22335a}
  .gr-btn:disabled,.gr-in:disabled{opacity:.4;cursor:not-allowed}
  .gr-edit{border:0;border-radius:10px;padding:9px 14px;font:600 14px inherit;font-family:inherit;background:rgba(255,255,255,.18);color:#fff;cursor:pointer}
  .gr-edit:hover{background:rgba(255,255,255,.3)}
  .gr.edit .gr-vaga{cursor:move}.gr.edit .gr-deco{cursor:move}.gr-deco{pointer-events:none}.gr.edit .gr-deco{pointer-events:all}
  .gr.edit .gr-svg{touch-action:none;user-select:none}
  .gr.edit .gr-vaga.sel rect.c,.gr-deco.sel rect.dc{stroke:#fbbf24;stroke-width:2.4;filter:drop-shadow(0 0 4px rgba(251,191,36,.7))}
  .gr-marq{fill:rgba(96,165,250,.15);stroke:#60a5fa;stroke-dasharray:4 3;stroke-width:1;pointer-events:none}
  .gr-editbox{border-top:1px solid var(--b200);padding:12px 16px;background:#0b1326}
  .gr-tb{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
  .gr-tbtn{border:0;border-radius:9px;padding:8px 11px;font-weight:600;font-size:13px;background:#1a2744;color:#9ec5ff;cursor:pointer;font-family:inherit}
  .gr-tbtn:hover{background:#22335a}.gr-tbtn.prim{background:#2563eb;color:#fff}.gr-tbtn.prim:hover{background:#1d4ed8}.gr-tbtn.perigo{color:#fca5a5}
  .gr-sep{width:1px;height:22px;background:var(--b200);margin:0 4px}
  .gr-hint{font-size:12px;color:#7f9bc9;margin:10px 0 8px}
  .gr-row{display:flex;gap:10px;flex-wrap:wrap;align-items:flex-end}
  .gr-lab{display:flex;flex-direction:column;gap:3px;font-size:11px;color:#8fb0e6}
  .gr-f{border:1.5px solid var(--b300);border-radius:8px;padding:7px 9px;font:600 13px system-ui,sans-serif;color:#e2ecff;background:#0f1830;min-width:90px;max-width:170px}
  .gr-f:focus{outline:none;border-color:#60a5fa}.gr-ck{flex-direction:row;align-items:center;gap:6px;font-size:13px;padding-bottom:8px}
  .gr-note{font-size:13px;color:#9db4de;margin:2px 0 8px}
  .gr-circ{pointer-events:none}
  .gr.desenha .gr-vaga,.gr.desenha .gr-deco{pointer-events:none!important}.gr.desenha .gr-svg{cursor:crosshair}
  .gr-deco.sel .cl{stroke:#fbbf24;stroke-opacity:1}.gr-deco.sel .pl{stroke:rgba(251,191,36,.18)}
  .gr-toast{position:absolute;left:50%;top:84px;transform:translateX(-50%);background:rgba(8,14,28,.9);border:1px solid #22d3ee;color:#67e8f9;font-weight:600;font-size:13px;padding:6px 14px;border-radius:99px;box-shadow:0 0 14px rgba(34,211,238,.35);opacity:0;transition:opacity .25s;pointer-events:none;z-index:5}
  .gr-card{position:relative}
  .gr-hd circle{pointer-events:all}.gr-hd .pt{fill:#fff;stroke:#22d3ee;stroke-width:1.6;cursor:grab}.gr-hd .pt:hover{fill:#67e8f9}.gr-hd .mid{fill:rgba(255,255,255,.35);stroke:#22d3ee;stroke-width:1;cursor:copy}.gr-hd .mid:hover{fill:#fff}
  .gr-test{display:flex;gap:8px;flex-wrap:wrap;align-items:center;padding:10px 16px;border-top:1px solid var(--b200);background:#0b1326;font-size:12px;color:#9db4de}
  .gr-test .gr-in{width:64px;padding:7px 9px;font-size:13px;letter-spacing:0}.gr-test .gr-btn{padding:8px 12px;font-size:13px}
  .gr-entr{pointer-events:none}.gr.edit .gr-entr{pointer-events:all;cursor:move}
  .gr-entr text{font-family:system-ui,sans-serif;fill:#67e8f9;text-anchor:middle;pointer-events:none;letter-spacing:.5px}
  .gr-car{pointer-events:none}
  .gr-trail{fill:none;stroke-linecap:round;stroke-linejoin:round;pointer-events:none;transition:opacity 1.1s}
  @keyframes gr-pulso{0%{filter:drop-shadow(0 0 0 var(--neon))}35%{filter:drop-shadow(0 0 9px var(--neon)) drop-shadow(0 0 3px var(--neon))}100%{filter:drop-shadow(0 0 0 var(--neon))}}
  .gr-vaga.chegou rect.c{animation:gr-pulso 1.3s ease-out 1}
  `;

  function injectCss() {
    if (document.getElementById('gr-css')) return;
    const s = document.createElement('style'); s.id = 'gr-css'; s.textContent = CSS; document.head.appendChild(s);
  }
  function el(tag, attrs, kids) {
    const e = document.createElement(tag);
    if (attrs) for (const k in attrs) { if (k === 'text') e.textContent = attrs[k]; else if (k === 'class') e.className = attrs[k]; else e.setAttribute(k, attrs[k]); }
    (kids || []).forEach(c => e.appendChild(c)); return e;
  }
  function sv(tag, attrs, text) {
    const e = document.createElementNS(NS, tag);
    if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text; return e;
  }
  const normPlaca = p => String(p || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const fmtPlaca = p => p && p.length === 7 ? p.slice(0, 3) + '-' + p.slice(3) : (p || '');

  function mount(container, opts) {
    opts = opts || {};
    injectCss();
    const podeEditar = opts.editor !== false;
    const placas = {};
    Object.keys(opts.placas || {}).forEach(k => { const p = normPlaca(opts.placas[k]); if (p) placas[k] = p; });
    let atual = (GARAGENS.find(g => g.id === opts.garagemInicial) || GARAGENS[0]).id;
    let selecionada = null;           // modo normal: vaga escolhida para placa
    let editando = false;             // modo editor
    const selSet = new Set();         // editor: itens selecionados
    let undo = [], redo = [], drag = null, marquee = null, vbEdit = null, aviso = '';
    const ativos = new Set(), adiar = new Set(); let camadaCarros = null, pronto = false, seqCarro = 0, tracando = false, traco = null, trocaInterna = false, rodando = false;
    const corPlaca = {}, anguloVaga = {}, fila = [], testes = new Set();
    const nodes = {};

    /* ---------- esqueleto ---------- */
    container.innerHTML = '';
    const root = el('div', { class: 'gr' });
    const card = el('div', { class: 'gr-card' });
    const title = el('div', { class: 'gr-title' });
    const count = el('span', { class: 'gr-count' });
    const prev = el('button', { class: 'gr-arrow', title: 'Garagem anterior', 'aria-label': 'Garagem anterior', text: '‹' });
    const next = el('button', { class: 'gr-arrow', title: 'Próxima garagem', 'aria-label': 'Próxima garagem', text: '›' });
    const sel = el('select', { class: 'gr-select', 'aria-label': 'Selecionar garagem' });
    function montarSelect() { sel.textContent = ''; GARAGENS.forEach(g => sel.appendChild(el('option', { value: g.id, text: g.id === 'T' ? 'Térreo' : 'Garagem ' + g.nome }))); sel.value = atual; }
    montarSelect();
    const bEdit = el('button', { class: 'gr-edit', text: '✏️ Editar' });
    const top = el('div', { class: 'gr-top' }, [title, count, el('div', { class: 'gr-nav' }, [prev, sel, next]), podeEditar ? bEdit : document.createTextNode('')]);
    const stage = el('div', { class: 'gr-stage' });
    const bar = el('div', { class: 'gr-bar' });
    bar.innerHTML = '<span><i></i>Livre</span><span><i style="background:#2563eb;border-color:#60a5fa"></i>Com placa</span><span><i style="background:#f59e0b;border-color:#f59e0b;border-radius:50%"></i>E = vaga extra</span><span>Clique de novo para desmarcar</span>';
    // painel normal
    const info = el('div', { class: 'gr-info' });
    const inp = el('input', { class: 'gr-in', placeholder: 'ABC1D23', maxlength: '8', 'aria-label': 'Placa' });
    const bSalvar = el('button', { class: 'gr-btn', text: 'Salvar placa' });
    const bLimpar = el('button', { class: 'gr-btn sec', text: 'Remover' });
    const bSim = el('button', { class: 'gr-btn sec', text: '🚗 Simular', title: 'Mostra o carro indo até a vaga selecionada' });
    const panel = el('div', { class: 'gr-panel' }, opts.editavel === false ? [info] : [info, inp, bSalvar, bLimpar, bSim]);
    // painel do editor
    const tb = el('div', { class: 'gr-tb' });
    const props = el('div', { class: 'gr-props' });
    const hint = el('div', { class: 'gr-hint', text: 'Arraste para mover · Shift+clique ou arraste no vazio para selecionar várias · R gira · setas movem (Shift = 10) · Alt desliga o encaixe · Del exclui · Ctrl+Z desfaz · Portão = onde o carro aparece · ✏️ Desenhar pista = arraste no mapa para desenhar por onde ele anda (Shift = reta) · selecione a pista para arrastar os pontinhos (clique no ponto do meio cria outro, duplo clique apaga) · Rampa tem sentido de subida (aparece ao selecionar)' });
    const editBox = el('div', { class: 'gr-editbox' }, [tb, hint, props]);
    editBox.style.display = 'none';
    const fileIn = el('input', { type: 'file', accept: '.json,application/json' }); fileIn.style.display = 'none';
    const tN = el('input', { class: 'gr-in', type: 'number', min: '1', max: '30', value: '3', 'aria-label': 'Quantidade de carros' });
    const tEsc = el('select', { class: 'gr-f' }, [el('option', { value: 'todas', text: 'Todas as garagens' }), el('option', { value: 'atual', text: 'Só a garagem atual' })]);
    const bEnv = el('button', { class: 'gr-btn', text: '🎲 Enviar carros' }), bPar = el('button', { class: 'gr-btn sec', text: '⏹ Parar' }), bLimp = el('button', { class: 'gr-btn sec', text: '🧹 Limpar testes' });
    const testBox = el('div', { class: 'gr-test' }, [el('span', { text: 'Teste de trajetos:' }), tN, el('span', { text: 'carros para vagas livres aleatórias' }), tEsc, bEnv, bPar, bLimp]);
    const toast = el('div', { class: 'gr-toast' });
    card.append(top, stage, bar, panel, opts.teste === false ? document.createTextNode('') : testBox, editBox, fileIn, toast); root.appendChild(card); container.appendChild(root);

    /* ---------- utilidades de dados ---------- */
    const G = () => GARAGENS.find(g => g.id === atual);
    const EDITAVEIS = ['room', 'core', 'hatch', 'circ', 'portao', 'pista'];
    function garantirIds() { GARAGENS.forEach(g => g.decor.forEach((d, i) => { if (!d.id && (EDITAVEIS.indexOf(d.t) >= 0)) d.id = g.id + '-d' + (i + 1); })); }
    garantirIds();
    function itens(g) { return g.vagas.map(o => ({ k: 'v', o })).concat(g.decor.filter(d => EDITAVEIS.indexOf(d.t) >= 0).map(o => ({ k: 'd', o }))); }
    function achaItem(id) { return itens(G()).find(i => i.o.id === id); }
    function vagaDe(id) { for (const g of GARAGENS) for (const v of g.vagas) if (v.id === id) return Object.assign({ garagem: g.id, garagemNome: g.nome }, v); return null; }
    function idExiste(id, exceto) { return GARAGENS.some(g => g.vagas.some(v => v.id === id && v !== exceto) || g.decor.some(d => d.id === id && d !== exceto)); }
    function rotulo(v) {
      const p = [];
      if (v.vaga) p.push('Vaga ' + v.vaga);
      if (v.tipo === 'loja') p.push(v.apto || v.reservada || 'LOJA 01'); else if (v.apto) p.push('Apto ' + v.apto + (v.extra ? ' (vaga extra)' : ''));
      if (v.uso) p.push(v.uso);
      if (v.tipo === 'pcd') p.push('deficiente');
      return p.join(' · ');
    }
    function bbox(g, soParede) {
      let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
      const add = (x, y, w, h) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x + w); y1 = Math.max(y1, y + h); };
      g.vagas.forEach(v => add(v.x, v.y, v.w, v.h));
      g.decor.forEach(d => {
        if (EDITAVEIS.indexOf(d.t) >= 0 && !(soParede && (d.fora || d.t === 'circ' || d.t === 'portao' || d.t === 'pista'))) add(d.x, d.y, d.w, d.h);
        else if (!soParede && d.t === 'text') add(d.x - 12 * (g.escala || 1), d.y - 12 * (g.escala || 1), 24 * (g.escala || 1), 24 * (g.escala || 1));
        else if (!soParede && d.t === 'outline') add(d.x, d.y, d.w, d.h);
      });
      if (x0 > x1) { x0 = y0 = 0; x1 = y1 = 100; }
      return { x0, y0, x1, y1 };
    }
    function ajustarParede(g) {
      const E = g.escala || 1, b = bbox(g, true), pad = 5 * E, o = g.decor.find(d => d.t === 'outline');
      if (o) { o.x = r1(b.x0 - pad); o.y = r1(b.y0 - pad); o.w = r1(b.x1 - b.x0 + 2 * pad); o.h = r1(b.y1 - b.y0 + 2 * pad); }
      g.viewBox = vbDe(g, 8);
    }
    function r1(v) { return Math.round(v * 10) / 10; }
    function vbDe(g, m) { const E = g.escala || 1, b = bbox(g, false), mm = m * E; return [r1(b.x0 - mm), r1(b.y0 - mm), r1(b.x1 - b.x0 + 2 * mm), r1(b.y1 - b.y0 + 2 * mm)].join(' '); }
    function vbAtual(g) { if (!editando) return g.viewBox; if (!vbEdit || vbEdit.id !== g.id) vbEdit = { id: g.id, vb: vbDe(g, 40) }; return vbEdit.vb; }

    /* ---------- desenho ---------- */
    function drawVaga(g, v, badges) {
      const E = g.escala || 1, grp = sv('g', { class: 'gr-vaga ' + v.tipo + (selSet.has(v.id) ? ' sel' : ''), 'data-id': v.id, tabindex: '0', role: 'button' });
      grp.appendChild(sv('title', null, rotulo(v)));
      grp.appendChild(sv('rect', { class: 'c', x: v.x, y: v.y, width: v.w, height: v.h, rx: 3 * E, ry: 3 * E }));
      const body = sv('g', {}); grp.appendChild(body); grp._body = body;
      const nodePlate = sv('g', {}); grp.appendChild(nodePlate); grp._plate = nodePlate;
      grp._v = v; grp._E = E;
      if (v.extra) {
        const b = sv('g', { class: 'badge' }), r = 4.6 * E;
        b.appendChild(sv('circle', { cx: v.x + v.w - 1 * E, cy: v.y + 1 * E, r }));
        b.appendChild(sv('text', { x: v.x + v.w - 1 * E, y: v.y + 1.2 * E, 'font-size': 6 * E }, 'E'));
        badges.push(b);
      }
      nodes[v.id] = grp;
      grp.addEventListener('pointerdown', e => { if (editando) iniciarArrasto(e, v.id); });
      grp.addEventListener('click', () => { if (!editando) selecionar(v.id); });
      grp.addEventListener('keydown', e => { if (!editando && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); selecionar(v.id); } });
      refreshVaga(v.id);
      return grp;
    }

    function refreshVaga(id) {
      const grp = nodes[id]; if (!grp || adiar.has(id)) return;
      const v = grp._v, E = grp._E, body = grp._body, pl = grp._plate, placa = placas[id];
      body.textContent = ''; pl.textContent = '';
      grp.classList.toggle('ocupada', !!placa);
      grp.querySelector('title').textContent = rotulo(v) + (placa ? ' — ' + fmtPlaca(placa) : '');
      if (grp._carNode) { grp._carNode.remove(); grp._carNode = null; }
      if (placa && opts.carros !== false) {
        if (!corPlaca[id]) corPlaca[id] = corNeon();
        const c = desenharCarro(Math.max(v.w, v.h) * .72, Math.min(v.w, v.h) * .52, E, corPlaca[id], 0, true), a = anguloVaga[id] !== undefined ? anguloVaga[id] : (v.w >= v.h ? 0 : -90);
        c.setAttribute('transform', 'translate(' + (v.x + v.w / 2) + ' ' + (v.y + v.h / 2) + ') rotate(' + a + ')'); grp.insertBefore(c, body); grp._carNode = c;
      } else if (!placa) { delete corPlaca[id]; delete anguloVaga[id]; }
      const cx = v.x + v.w / 2, cy = v.y + v.h / 2, land = v.w >= v.h;
      const T = (txt, cls, x, y, fs, rot) => { const t = sv('text', { class: cls, x, y, 'font-size': fs }, txt); if (rot) t.setAttribute('transform', 'rotate(-90 ' + x + ' ' + y + ')'); return t; };
      const apto = v.tipo === 'loja' ? (v.apto || v.reservada || 'LOJA 01') : v.tipo === 'pcd' ? '♿ PCD' : (v.apto || v.uso || '');
      const vaga = v.tipo === 'pcd' ? '' : (v.vaga || '');
      if (land) {
        if (placa) {
          const l1 = (vaga ? vaga + ' · ' : '') + apto;
          body.appendChild(T(l1, 'l1', cx, v.y + v.h * 0.30, Math.min(7.2 * E, (v.w - 4 * E) / (Math.max(l1.length, 1) * 0.62)), false));
          pl.appendChild(T(fmtPlaca(placa), 'plate', cx, v.y + v.h * 0.72, Math.min(8 * E, (v.w - 5 * E) / (fmtPlaca(placa).length * 0.64)), false));
        } else {
          if (vaga) body.appendChild(T(vaga, 'l1', cx, v.y + v.h * 0.27, 6.2 * E, false));
          const fs = Math.min((apto.length > 3 ? 9 : 10.5) * E, (v.w - 4 * E) / (Math.max(apto.length, 1) * 0.62));
          body.appendChild(T(apto, 'l2', cx, vaga ? v.y + v.h * 0.67 : cy, fs, false));
        }
      } else {
        if (placa) {
          body.appendChild(T(apto, 'l2', cx, v.y + 8 * E, Math.min(8.2 * E, (v.w - 3 * E) / (Math.max(apto.length, 1) * 0.62)), false));
          const len = v.h - 18 * E;
          pl.appendChild(T(placa, 'plate', cx, v.y + 14 * E + len / 2, Math.min(7.4 * E, len / (placa.length * 0.64)), true));
        } else {
          if (vaga) body.appendChild(T(vaga, 'l1', cx, v.y + v.h * 0.30, 6.2 * E, false));
          const fs = Math.min((apto.length > 3 ? 8.6 : 10) * E, (v.w - 3 * E) / (Math.max(apto.length, 1) * 0.62));
          body.appendChild(T(apto, 'l2', cx, vaga ? v.y + v.h * 0.58 : cy, fs, false));
          if (v.uso && v.apto && v.uso !== v.apto) body.appendChild(T(v.uso, 'l3', cx, v.y + v.h * 0.82, 5.2 * E, false));
        }
      }
    }

    function desenhar() {
      const g = G(), E = g.escala || 1;
      encerrarAnimacoes();
      Object.keys(nodes).forEach(k => delete nodes[k]);
      stage.textContent = '';
      const svg = sv('svg', { class: 'gr-svg', viewBox: vbAtual(g), role: 'img', 'aria-label': 'Mapa da garagem ' + g.nome });
      const defs = sv('defs'); const pat = sv('pattern', { id: 'gr-hatch', width: 5 * E, height: 5 * E, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' });
      pat.appendChild(sv('line', { x1: 0, y1: 0, x2: 0, y2: 5 * E, stroke: '#2a3f6a', 'stroke-width': 1.2 * E })); defs.appendChild(pat); svg.appendChild(defs);
      g.decor.forEach(d => {
        if (d.t === 'outline') { svg.appendChild(sv('rect', { class: 'gr-wall', x: d.x, y: d.y, width: d.w, height: d.h, rx: 8 * E, fill: '#0c1528', stroke: '#2a3f6a', 'stroke-width': 1.4 * E })); desenharCirculacao(g, svg); }
        else if ((d.t === 'pista' || d.t === 'circ' || d.t === 'portao') && !editando) { /* só aparece na janela de edição */ }
        else if (d.t === 'pista') {
          const grp = sv('g', { class: 'gr-deco' + (selSet.has(d.id) ? ' sel' : ''), 'data-id': d.id });
          const dd = 'M' + (d.pts || []).map(p => r1(d.x + p.x) + ' ' + r1(d.y + p.y)).join('L');
          grp.appendChild(sv('path', { class: 'pl', d: dd, fill: 'none', stroke: 'rgba(34,211,238,.10)', 'stroke-width': d.lw || 30 * E, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
          grp.appendChild(sv('path', { class: 'cl', d: dd, fill: 'none', stroke: 'rgba(103,232,249,.28)', 'stroke-width': .9 * E, 'stroke-dasharray': (5 * E) + ' ' + (4 * E), 'stroke-linecap': 'round', 'pointer-events': 'none' }));
          grp.addEventListener('pointerdown', e => { if (editando) iniciarArrasto(e, d.id); });
          svg.appendChild(grp);
        }
        else if (d.t === 'room' || d.t === 'core' || d.t === 'hatch' || d.t === 'circ' || d.t === 'portao') {
          const grp = sv('g', { class: 'gr-deco' + (selSet.has(d.id) ? ' sel' : ''), 'data-id': d.id });
          if (d.t === 'circ') grp.appendChild(sv('rect', { class: 'dc', x: d.x, y: d.y, width: d.w, height: d.h, fill: 'rgba(34,211,238,.07)', stroke: editando ? '#22d3ee' : 'none', 'stroke-dasharray': editando ? (4 * E) + ' ' + (3 * E) : null, 'stroke-width': 1 * E }));
          else if (d.t === 'portao') grp.appendChild(sv('rect', { class: 'dc', x: d.x, y: d.y, width: d.w, height: d.h, rx: 1.5 * E, fill: 'rgba(34,211,238,.30)', stroke: '#22d3ee', 'stroke-width': 1.2 * E }));
          else if (d.t === 'hatch') grp.appendChild(sv('rect', { class: 'dc', x: d.x, y: d.y, width: d.w, height: d.h, fill: 'url(#gr-hatch)', stroke: '#2a3f6a', 'stroke-width': 1 * E, opacity: .9 }));
          else grp.appendChild(sv('rect', { class: 'dc', x: d.x, y: d.y, width: d.w, height: d.h, rx: 4 * E, fill: d.t === 'room' ? '#16233f' : '#1b2b4d', stroke: '#2a3f6a', 'stroke-width': 1 * E }));
          if (d.label) {
            const lab = sv('text', { x: d.x + d.w / 2, y: d.y + d.h / 2, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-size': (d.size || (d.t === 'room' ? 7.2 : 6.4)) * E, fill: '#7f9bc9', 'font-weight': 400, 'font-family': 'system-ui,sans-serif', 'pointer-events': 'none' }, d.label);
            if (!d.nosplit && (d.h > d.w * 1.4 || d.label.length * 4.2 * E > d.w)) { const parts = d.label.split(' '); if (parts.length > 1) { lab.textContent = ''; parts.forEach((p, i) => lab.appendChild(sv('tspan', { x: d.x + d.w / 2, dy: i === 0 ? -(parts.length - 1) * 4 * E : 8 * E }, p))); } }
            if (editando && ehRampa(d)) { const ex = extremosRampa(g, d); [['SOBE ▲', ex.ini], ['CHEGA ●', ex.fim]].forEach(([tx, p]) => grp.appendChild(sv('text', { x: p.x, y: p.y, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-size': 4.6 * E, fill: tx[0] === 'S' ? '#fbbf24' : '#67e8f9', 'font-family': 'system-ui,sans-serif', 'pointer-events': 'none' }, tx))); }
            if (editando && d.sobe && ehRampa(d)) { grp.appendChild(sv('text', { x: d.x + d.w / 2, y: d.y + d.h / 2 + 8 * E, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-size': 6 * E, fill: '#67e8f9', 'font-family': 'system-ui,sans-serif', 'pointer-events': 'none' }, '▲ sobe p/ ' + d.sobe)); }
            if (d.t === 'portao') { const h = d.w >= d.h; lab.setAttribute('x', h ? d.x + d.w / 2 : d.x - 3 * E); lab.setAttribute('y', h ? d.y - 5 * E : d.y + d.h / 2); lab.setAttribute('text-anchor', h ? 'middle' : 'end'); lab.setAttribute('fill', '#67e8f9'); lab.setAttribute('font-size', 5.4 * E); }
            grp.appendChild(lab);
          }
          grp.addEventListener('pointerdown', e => { if (editando) iniciarArrasto(e, d.id); });
          svg.appendChild(grp);
        } else if (d.t === 'text') {
          const t = sv('text', { x: d.x, y: d.y, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-size': d.size, fill: '#4a638f', 'font-weight': 400, 'letter-spacing': 2, 'font-family': 'system-ui,sans-serif', 'pointer-events': 'none' }, d.txt);
          if (d.rot) t.setAttribute('transform', 'rotate(90 ' + d.x + ' ' + d.y + ')');
          svg.appendChild(t);
        }
      });
      const badges = [];
      g.vagas.forEach(v => svg.appendChild(drawVaga(g, v, badges)));
      badges.forEach(b => { b.setAttribute('pointer-events', 'none'); svg.appendChild(b); });
      desenharHandles(g, svg);
      camadaCarros = sv('g', { class: 'gr-carros' }); svg.appendChild(camadaCarros);
      if (marquee) svg.appendChild(sv('rect', { class: 'gr-marq', x: Math.min(marquee.x0, marquee.x1), y: Math.min(marquee.y0, marquee.y1), width: Math.abs(marquee.x1 - marquee.x0), height: Math.abs(marquee.y1 - marquee.y0) }));
      svg.addEventListener('pointerdown', e => { if (!editando) return; if (tracando) iniciarTraco(e); else if (e.target === svg || (e.target.classList && e.target.classList.contains('gr-wall'))) iniciarMarquee(e); });
      stage.appendChild(svg);
      sel.value = atual;
      title.textContent = '🚗 ' + (g.id === 'T' ? 'Térreo' : 'Garagem ' + g.nome);
      atualizarContagem();
      if (!editando && selecionada && nodes[selecionada]) nodes[selecionada].classList.add('sel');
    }

    function atualizarContagem() {
      const g = G(), n = g.vagas.filter(v => placas[v.id]).length;
      count.textContent = editando ? g.vagas.length + ' vagas · ' + selSet.size + ' selecionado(s)' : n + ' de ' + g.vagas.length + ' vagas com placa';
    }

    /* ---------- circulação, rota e carrinho ---------- */
    const gradeCache = {};
    const ehRampa = d => d && (d.t === 'hatch' || /rampa/i.test(d.label || ''));
    const dirDe = d => d.dir || (d.w >= d.h ? 'e' : 'n');
    function portoesDe(g) {
      const E = g.escala || 1, ps = g.decor.filter(d => d.t === 'portao').map(d => ({ x: d.x + d.w / 2, y: d.y + d.h / 2 }));
      if (ps.length) return ps;
      if (g.entrada && isFinite(g.entrada.x)) return [{ x: g.entrada.x, y: g.entrada.y }];
      const o = g.decor.find(d => d.t === 'outline');
      return [o ? { x: o.x + o.w / 2, y: o.y + o.h - 6 * E } : { x: 0, y: 0 }];
    }
    // a rampa tem dois lados: INI = onde o carro começa a subir (vai para a garagem de cima) · FIM = por onde o carro sai da rampa quando chega de baixo
    function extremosRampa(g, d) {
      const E = g.escala || 1, cx = d.x + d.w / 2, cy = d.y + d.h / 2, dr = dirDe(d), vert = dr === 'n' || dr === 's', len = vert ? d.h : d.w, m = Math.min(len * .3, 14 * E), off = 5 * E;
      if (dr === 'n') return { ini: { x: cx, y: d.y + d.h - m }, fim: { x: cx, y: d.y + m }, iniOut: { x: cx, y: d.y + d.h + off }, fimOut: { x: cx, y: d.y - off } };
      if (dr === 's') return { ini: { x: cx, y: d.y + m }, fim: { x: cx, y: d.y + d.h - m }, iniOut: { x: cx, y: d.y - off }, fimOut: { x: cx, y: d.y + d.h + off } };
      if (dr === 'e') return { ini: { x: d.x + m, y: cy }, fim: { x: d.x + d.w - m, y: cy }, iniOut: { x: d.x - off, y: cy }, fimOut: { x: d.x + d.w + off, y: cy } };
      return { ini: { x: d.x + d.w - m, y: cy }, fim: { x: d.x + m, y: cy }, iniOut: { x: d.x + d.w + off, y: cy }, fimOut: { x: d.x - off, y: cy } };
    }
    // grade: 0 livre · 1 parede/sala (bloqueia) · 2 vaga (passa só com custo alto) · 3 rampa
    function gradeDe(g) {
      const key = JSON.stringify([g.vagas, g.decor]);
      const c = gradeCache[g.id]; if (c && c.key === key) return c;
      const o = g.decor.find(d => d.t === 'outline'); if (!o) return null;
      const E = g.escala || 1, cs = 3 * E, ins = 2 * E, x0 = o.x + ins, y0 = o.y + ins;
      const nx = Math.max(1, Math.floor((o.w - 2 * ins) / cs)), ny = Math.max(1, Math.floor((o.h - 2 * ins) / cs));
      const pistas = g.decor.filter(d => d.t === 'pista'), soPistas = pistas.length > 0, mask = new Uint8Array(nx * ny);
      pistas.forEach(p => { const lw = (p.lw || 30 * E) / 2, P = (p.pts || []).map(q => ({ x: p.x + q.x, y: p.y + q.y })); for (let a = 0; a < P.length; a++) { const A = P[a], B = P[Math.min(a + 1, P.length - 1)], i0 = Math.max(0, Math.floor((Math.min(A.x, B.x) - lw - x0) / cs)), i1 = Math.min(nx - 1, Math.ceil((Math.max(A.x, B.x) + lw - x0) / cs)), j0 = Math.max(0, Math.floor((Math.min(A.y, B.y) - lw - y0) / cs)), j1 = Math.min(ny - 1, Math.ceil((Math.max(A.y, B.y) + lw - y0) / cs)); const dx = B.x - A.x, dy = B.y - A.y, l2 = dx * dx + dy * dy; for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const x = x0 + (i + .5) * cs, y = y0 + (j + .5) * cs, t = l2 ? Math.max(0, Math.min(1, ((x - A.x) * dx + (y - A.y) * dy) / l2)) : 0; if (Math.hypot(x - A.x - t * dx, y - A.y - t * dy) <= lw) mask[j * nx + i] = 1; } } });
      const vg = new Int16Array(nx * ny).fill(-1), tp = new Uint8Array(nx * ny), dentro = (r, x, y) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
      const duros = g.decor.filter(d => (d.t === 'room' || d.t === 'core') && !d.fora && !ehRampa(d)), rampas = g.decor.filter(ehRampa), circs = g.decor.filter(d => d.t === 'circ');
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const x = x0 + (i + .5) * cs, y = y0 + (j + .5) * cs; let t = 0, vi = -1;
        if (duros.some(r => dentro(r, x, y))) t = 1;
        else if ((vi = g.vagas.findIndex(r => dentro(r, x, y))) >= 0) { t = 2; vg[j * nx + i] = vi; }
        else if (rampas.some(r => dentro(r, x, y))) t = 3;
        else if (soPistas) t = 4;
        if (circs.some(r => dentro(r, x, y)) || (soPistas && mask[j * nx + i] && t !== 3)) t = 0;
        tp[j * nx + i] = t;
      }
      const perto = new Uint8Array(nx * ny);
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        if (tp[j * nx + i] === 1 || tp[j * nx + i] === 2 || tp[j * nx + i] === 3) continue;
        for (let dj = -1; dj <= 1 && !perto[j * nx + i]; dj++) for (let di = -1; di <= 1; di++) {
          const a = i + di, b = j + dj; if (a < 0 || b < 0 || a >= nx || b >= ny) { perto[j * nx + i] = 1; break; }
          const t = tp[b * nx + a]; if (t === 1 || t === 2 || t === 3) { perto[j * nx + i] = 1; break; }
        }
      }
      return gradeCache[g.id] = { key, nx, ny, cs, x0, y0, tp, perto, vg };
    }
    function desenharCirculacao(g, svg) {
      if (!editando || g.decor.some(d => d.t === 'pista')) return;
      const gr = gradeDe(g); if (!gr) return;
      let d = '';
      for (let j = 0; j < gr.ny; j++) {
        let i = 0;
        while (i < gr.nx) {
          if (gr.tp[j * gr.nx + i] !== 0) { i++; continue; }
          let k = i; while (k < gr.nx && gr.tp[j * gr.nx + k] === 0) k++;
          d += 'M' + r1(gr.x0 + i * gr.cs) + ' ' + r1(gr.y0 + j * gr.cs) + 'h' + r1((k - i) * gr.cs) + 'v' + r1(gr.cs) + 'h' + r1(-(k - i) * gr.cs) + 'z';
          i = k;
        }
      }
      if (d) svg.appendChild(sv('path', { class: 'gr-circ', d, fill: 'rgba(34,211,238,.055)', 'shape-rendering': 'crispEdges' }));
    }
    function simplificarRDP(p, eps) {
      if (p.length < 3) return p; let dmax = 0, im = 0; const A = p[0], B = p[p.length - 1], dx = B.x - A.x, dy = B.y - A.y, l = Math.hypot(dx, dy) || 1;
      for (let i = 1; i < p.length - 1; i++) { const d = Math.abs(dy * p[i].x - dx * p[i].y + B.x * A.y - B.y * A.x) / l; if (d > dmax) { dmax = d; im = i; } }
      if (dmax <= eps) return [A, B]; return simplificarRDP(p.slice(0, im + 1), eps).slice(0, -1).concat(simplificarRDP(p.slice(im), eps));
    }
    function iniciarTraco(e) {
      if (e.button !== 0) return; e.preventDefault(); const g = G(), E = g.escala || 1; const pts = [svgPt(e)]; const svg = stage.querySelector('svg');
      const prev = sv('path', { fill: 'none', stroke: '#22d3ee', 'stroke-width': 2 * E, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: .8, 'pointer-events': 'none' }); svg.appendChild(prev);
      const mostrarPrev = (reta) => { const q = reta ? [pts[0], pts[pts.length - 1]] : pts; prev.setAttribute('d', 'M' + q.map(p => p.x + ' ' + p.y).join('L')); };
      const mv = ev => { const p = svgPt(ev), u = pts[pts.length - 1]; if (Math.hypot(p.x - u.x, p.y - u.y) >= 2.5 * E) { pts.push({ x: p.x, y: p.y }); } mostrarPrev(ev.shiftKey); };
      const up = ev => {
        window.removeEventListener('pointermove', mv); prev.remove();
        let q = ev.shiftKey ? [pts[0], pts[pts.length - 1]] : simplificarRDP(pts, 1.8 * E);
        if (q.length < 2 || Math.hypot(q[q.length - 1].x - q[0].x, q[q.length - 1].y - q[0].y) < 8 * E) return;
        const cont = {}; g.vagas.forEach(v => { const k = Math.min(v.w, v.h); cont[k] = (cont[k] || 0) + 1; }); const sv_ = +(Object.keys(cont).sort((a, b) => cont[b] - cont[a])[0] || 44 * E);
        const x0 = Math.min(...q.map(p => p.x)), y0 = Math.min(...q.map(p => p.y)), x1 = Math.max(...q.map(p => p.x)), y1 = Math.max(...q.map(p => p.y));
        let n = g.decor.length + 1; while (idExiste(g.id + '-d' + n)) n++;
        pushUndo(); const it = { t: 'pista', id: g.id + '-d' + n, x: r1(x0), y: r1(y0), w: r1(Math.max(x1 - x0, 1)), h: r1(Math.max(y1 - y0, 1)), lw: r1(sv_ * .8), pts: q.map(p => ({ x: r1(p.x - x0), y: r1(p.y - y0) })) };
        g.decor.push(it); selSet.clear(); selSet.add(it.id); commit(true);
      };
      window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up, { once: true });
    }

    const absPts = o => o.pts.map(p => ({ x: o.x + p.x, y: o.y + p.y }));
    function aplicarAbs(o, P) {
      const x0 = Math.min(...P.map(p => p.x)), y0 = Math.min(...P.map(p => p.y)), x1 = Math.max(...P.map(p => p.x)), y1 = Math.max(...P.map(p => p.y));
      o.x = r1(x0); o.y = r1(y0); o.w = r1(Math.max(x1 - x0, 1)); o.h = r1(Math.max(y1 - y0, 1)); o.pts = P.map(p => ({ x: r1(p.x - o.x), y: r1(p.y - o.y) }));
    }
    function desenharHandles(g, svg) {
      if (!editando || tracando || selSet.size !== 1) return;
      const o = g.decor.find(d => d.t === 'pista' && selSet.has(d.id)); if (!o) return;
      const E = g.escala || 1, P = absPts(o), grp = sv('g', { class: 'gr-hd' });
      for (let i = 0; i < P.length - 1; i++) {
        const mx = (P[i].x + P[i + 1].x) / 2, my = (P[i].y + P[i + 1].y) / 2, c = sv('circle', { class: 'mid', cx: mx, cy: my, r: 3.8 * E });
        c.addEventListener('pointerdown', e => { if (e.button !== 0) return; e.stopPropagation(); e.preventDefault(); iniciarVertice(o, i + 1, { x: mx, y: my }); }); grp.appendChild(c);
      }
      P.forEach((p, i) => {
        const c = sv('circle', { class: 'pt', cx: p.x, cy: p.y, r: 5.4 * E });
        c.addEventListener('pointerdown', e => { if (e.button !== 0) return; e.stopPropagation(); e.preventDefault(); iniciarVertice(o, i, null); });
        c.addEventListener('dblclick', e => { e.stopPropagation(); if (o.pts.length > 2) { pushUndo(); const Q = absPts(o); Q.splice(i, 1); aplicarAbs(o, Q); commit(false); } });
        grp.appendChild(c);
      });
      svg.appendChild(grp);
    }
    function iniciarVertice(o, i, novo) {
      const antes = snapshot(); let moved = false;
      if (novo) { const Q = absPts(o); Q.splice(i, 0, novo); aplicarAbs(o, Q); moved = true; desenhar(); }
      const mv = ev => { const p = svgPt(ev), Q = absPts(o); Q[i] = { x: r1(p.x), y: r1(p.y) }; aplicarAbs(o, Q); moved = true; desenhar(); };
      const up = () => { window.removeEventListener('pointermove', mv); if (moved) { undo.push(antes); if (undo.length > 100) undo.shift(); redo = []; commit(false); } };
      window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up, { once: true });
    }

    // A* em grade (8 vizinhos). Vaga alheia custa caro, mas não é proibida (vaga encaixada entre outras ainda é alcançável).
    function astar(gr, ini, fim, opt) {
      const { nx, ny, tp, perto } = gr, N = nx * ny, custo = i => { const t = tp[i]; if (t === 1 || t === 3) return Infinity; if (t === 2) { const vi = gr.vg[i]; return opt && vi === opt.alvo ? 1 : opt && opt.ocup && opt.ocup.has(vi) ? Infinity : 40; } return t === 4 ? 9 : 1 + (perto[i] ? 3 : 0); };
      const G0 = new Float32Array(N).fill(Infinity), pai = new Int32Array(N).fill(-1), fechado = new Uint8Array(N);
      const fx = fim % nx, fy = (fim / nx) | 0, h = i => { const dx = Math.abs((i % nx) - fx), dy = Math.abs(((i / nx) | 0) - fy); return (dx + dy) + (Math.SQRT2 - 2) * Math.min(dx, dy); };
      const heap = []; const push = (f, i) => { heap.push([f, i]); let k = heap.length - 1; while (k > 0) { const p = (k - 1) >> 1; if (heap[p][0] <= heap[k][0]) break; [heap[p], heap[k]] = [heap[k], heap[p]]; k = p; } };
      const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let k = 0; for (; ;) { let l = 2 * k + 1, r = l + 1, m = k; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === k) break; [heap[m], heap[k]] = [heap[k], heap[m]]; k = m; } } return top; };
      G0[ini] = 0; push(h(ini), ini);
      while (heap.length) {
        const [, i] = pop(); if (fechado[i]) continue; fechado[i] = 1;
        if (i === fim) { const cam = []; for (let k = i; k >= 0; k = pai[k]) cam.push(k); return { custo: G0[i], cam: cam.reverse() }; }
        const ix = i % nx, iy = (i / nx) | 0;
        for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
          if (!di && !dj) continue; const a = ix + di, b = iy + dj; if (a < 0 || b < 0 || a >= nx || b >= ny) continue;
          const k = b * nx + a, ck = custo(k); if (ck === Infinity || fechado[k]) continue;
          if (di && dj && (custo(iy * nx + a) === Infinity || custo(b * nx + ix) === Infinity)) continue;   // não corta quina de parede
          const ng = G0[i] + ck * (di && dj ? Math.SQRT2 : 1); if (ng < G0[k]) { G0[k] = ng; pai[k] = i; push(ng + h(k), k); }
        }
      }
      return null;
    }
    function celulaPerto(gr, x, y) {
      const i0 = Math.floor((x - gr.x0) / gr.cs), j0 = Math.floor((y - gr.y0) / gr.cs);
      for (let r = 0; r < 14; r++) for (let dj = -r; dj <= r; dj++) for (let di = -r; di <= r; di++) {
        if (Math.max(Math.abs(di), Math.abs(dj)) !== r) continue;
        const i = i0 + di, j = j0 + dj; if (i < 0 || j < 0 || i >= gr.nx || j >= gr.ny) continue;
        if (gr.tp[j * gr.nx + i] !== 1 && gr.tp[j * gr.nx + i] !== 3) return j * gr.nx + i;
      }
      return -1;
    }
    // trecho a pé de carro dentro de uma garagem: de `ent` até a vaga `v` (ou até o ponto `alvo`)
    function rotaPara(g, ent, v, alvo) {
      const gr = gradeDe(g), ocup = new Set(); g.vagas.forEach((x, i) => { if (placas[x.id] && (!v || x.id !== v.id)) ocup.add(i); });
      const alvoIdx = v ? g.vagas.findIndex(x => x.id === v.id) : -1, ops = [{ alvo: alvoIdx, ocup }, { alvo: alvoIdx, ocup: new Set() }];   // vaga ocupada é parede; só atravessa vaga livre
      if (!v) {
        const ini = gr && celulaPerto(gr, ent.x, ent.y), fim = gr && celulaPerto(gr, alvo.x, alvo.y); if (!gr || ini < 0 || fim < 0) return [ent, alvo];
        const r = astar(gr, ini, fim, ops[0]) || astar(gr, ini, fim, ops[1]); return r ? suavizar(gr, r.cam, ent, alvo, null) : [ent, alvo];
      }
      const E = g.escala || 1, cx = v.x + v.w / 2, cy = v.y + v.h / 2, land = v.w >= v.h, L = land ? v.w : v.h, ax = land ? [1, 0] : [0, 1], lat = [-ax[1], ax[0]];
      if (!gr) return [ent, { x: cx, y: cy }];
      const Lc = L * .72, Wc = Math.min(v.w, v.h) * .52, h = Wc * .6 + 2 * E, s0 = Lc * .85;   // A = ponto no corredor em frente à vaga · B = onde o carro para antes de dar ré
      const colisao = P => { const i = Math.floor((P.x - gr.x0) / gr.cs), j = Math.floor((P.y - gr.y0) / gr.cs); if (i < 0 || j < 0 || i >= gr.nx || j >= gr.ny) return 1; const k = j * gr.nx + i, t = gr.tp[k]; if (t === 1 || t === 3) return 1; if (t === 2 && gr.vg[k] !== alvoIdx) return ops[0].ocup.has(gr.vg[k]) ? 1 : .3; return 0; };
      const arco = (B, A, C) => { const q = []; for (let k = 1; k <= 24; k++) { const t = k / 24, u = 1 - t; q.push({ x: u * u * B.x + 2 * u * t * A.x + t * t * C.x, y: u * u * B.y + 2 * u * t * A.y + t * t * C.y }); } return q; };
      const ini = celulaPerto(gr, ent.x, ent.y); let melhor = null; const C = { x: cx, y: cy };
      for (let oi = 0; oi < 2 && !melhor && ini >= 0; oi++) [-1, 1].forEach(sg => {
        const A = { x: cx + sg * ax[0] * (L / 2 + h), y: cy + sg * ax[1] * (L / 2 + h) };
        const fim = celulaPerto(gr, A.x, A.y); if (fim < 0) return;
        const r = astar(gr, ini, fim, ops[oi]); if (!r) return;
        [-1, 1].forEach(sa => {
          const B = { x: A.x + sa * lat[0] * s0, y: A.y + sa * lat[1] * s0 }, back = arco(B, A, C);
          let col = colisao(B); back.forEach(P => { col += colisao(P); });
          const sc = r.custo + 60 * col; if (!melhor || sc < melhor.sc) melhor = { r, A, B, back, sc };
        });
      });
      if (!melhor) return [ent, C];
      const fw = suavizar(gr, melhor.r.cam, ent, melhor.A, melhor.B); fw.back = melhor.back; return fw;
    }
    function suavizar(gr, cam, ent, fimPt, extra) {
      let pts = cam.map(k => ({ x: gr.x0 + ((k % gr.nx) + .5) * gr.cs, y: gr.y0 + (((k / gr.nx) | 0) + .5) * gr.cs }));
      const livre = (a, b) => { const n = Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / (gr.cs * .5)); for (let s = 0; s <= n; s++) { const x = a.x + (b.x - a.x) * s / n, y = a.y + (b.y - a.y) * s / n, i = Math.floor((x - gr.x0) / gr.cs), j = Math.floor((y - gr.y0) / gr.cs); if (i < 0 || j < 0 || i >= gr.nx || j >= gr.ny) return false; const k = j * gr.nx + i; if (gr.tp[k] === 1 || gr.tp[k] === 2 || gr.tp[k] === 3 || gr.tp[k] === 4 || gr.perto[k]) return false; } return true; };
      const sp = [pts[0]]; let a = 0;
      while (a < pts.length - 1) { let b = pts.length - 1; while (b > a + 1 && !livre(pts[a], pts[b])) b--; sp.push(pts[b]); a = b; }
      const q = sp; q[0] = { x: ent.x, y: ent.y }; q[q.length - 1] = fimPt;
      return extra ? q.concat([extra]) : q;
    }
    // cantos viram curvas (Bézier) com raio proporcional ao carro; o último trecho fica reto para o carro entrar alinhado na vaga
    function arredondar(pts, r, passo) {
      const p = pts.filter((q, i) => !i || Math.hypot(q.x - pts[i - 1].x, q.y - pts[i - 1].y) > .01);
      if (p.length < 3) return p; const out = [p[0]];
      for (let i = 1; i < p.length - 1; i++) {
        const a = p[i - 1], c = p[i], b = p[i + 1], l1 = Math.hypot(c.x - a.x, c.y - a.y), l2 = Math.hypot(b.x - c.x, b.y - c.y), rr = Math.min(r, l1 * .5, l2 * .5);
        const p0 = { x: c.x + (a.x - c.x) / l1 * rr, y: c.y + (a.y - c.y) / l1 * rr }, p2 = { x: c.x + (b.x - c.x) / l2 * rr, y: c.y + (b.y - c.y) / l2 * rr }, n = Math.max(6, Math.ceil(rr * 2 / passo));
        for (let k = 0; k <= n; k++) { const t = k / n, u = 1 - t; out.push({ x: u * u * p0.x + 2 * u * t * c.x + t * t * p2.x, y: u * u * p0.y + 2 * u * t * c.y + t * t * p2.y }); }
      }
      out.push(p[p.length - 1]); return out;
    }
    // plano da viagem seguindo as ligações das rampas (campo "sobe"): portão -> rampa -> garagem seguinte ... -> vaga
    function planoViagem(v) {
      const alvo = v.garagem, ids = GARAGENS.map(x => x.id), gDe = id => GARAGENS.find(x => x.id === id);
      let inicios = GARAGENS.filter(g => g.decor.some(d => d.t === 'portao')).map(g => g.id); if (!inicios.length) inicios = [ids.indexOf('T') >= 0 ? 'T' : ids[0]];
      let cadeia = null;
      inicios.forEach(s0 => {
        const fila = [[s0]], vis = new Set([s0]);
        while (fila.length) {
          const c = fila.shift(), u = c[c.length - 1]; if (u === alvo) { if (!cadeia || c.length < cadeia.length) cadeia = c; break; }
          (gDe(u) ? gDe(u).decor.filter(ehRampa) : []).forEach(r => { if (r.sobe && !vis.has(r.sobe) && gDe(r.sobe)) { vis.add(r.sobe); fila.push(c.concat(r.sobe)); } });
        }
      });
      if (!cadeia) cadeia = [alvo];
      return cadeia.map((gid, k) => {
        const g = gDe(gid), E = g.escala || 1, ultima = k === cadeia.length - 1, rampas = g.decor.filter(ehRampa), prox = ultima ? null : cadeia[k + 1], ant = k > 0 ? cadeia[k - 1] : null;
        const rUp = prox ? rampas.find(r => r.sobe === prox) : null;
        const rCh = k > 0 ? (rampas.find(r => r.desce === ant) || (rampas.length > 1 ? (rampas.find(r => r !== rUp) || rampas[0]) : rampas[0])) : null;
        const ref = g.vagas[0] || v, rad = .9 * Math.max(ref.w, ref.h) * .72;
        const lerp = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
        const dist = r => { let c = 0; for (let i = 1; i < r.length; i++) c += Math.hypot(r[i].x - r[i - 1].x, r[i].y - r[i - 1].y); return c; };
        let pre = [], partidas;
        if (rCh) { const e = extremosRampa(g, rCh); pre = [lerp(e.ini, e.fim, .4), e.fim]; partidas = [e.fimOut]; }
        else partidas = portoesDe(g);
        let mel = null;
        partidas.forEach(pt => {
          let r;
          if (ultima) r = rotaPara(g, pt, v);
          else { const e2 = extremosRampa(g, rUp); r = rotaPara(g, pt, null, e2.iniOut).concat([e2.ini, e2.fim]); }
          const c = dist(r); if (!mel || c < mel.c) mel = { c, r };
        });
        const fwd = arredondar(pre.concat(mel.r), rad, 1.6 * E), back = mel.r.back || null;
        return { gid, pts: back ? fwd.concat(back) : fwd, revFrom: back ? fwd.length : undefined, rampas: rampas.map(d => ({ x: d.x, y: d.y, w: d.w, h: d.h })), ultima, destino: prox };
      });
    }
    function corNeon() { const faixas = [[0, 185], [275, 360]], f = faixas[Math.random() < .55 ? 0 : 1], h = Math.round(f[0] + Math.random() * (f[1] - f[0])); return 'hsl(' + h + ',100%,60%)'; }
    function desenharCarro(L, W, E, cor, id, parado) {
      const car = sv('g', { class: 'gr-car' }), corpo = sv('g', { style: parado ? 'filter:drop-shadow(0 0 2px ' + cor + ');opacity:.8' : 'filter:drop-shadow(0 0 2px ' + cor + ') drop-shadow(0 0 7px ' + cor + ')' });
      const grad = parado ? null : sv('linearGradient', { id: 'gr-beam-' + id, x1: 0, y1: 0, x2: 1, y2: 0 });
      if (!parado) { grad.appendChild(sv('stop', { offset: 0, 'stop-color': cor, 'stop-opacity': .38 })); grad.appendChild(sv('stop', { offset: 1, 'stop-color': cor, 'stop-opacity': 0 })); car.appendChild(sv('defs', null)); car.firstChild.appendChild(grad); }
      if (!parado) car.appendChild(sv('polygon', { points: [L / 2 - 1, -W * .3, L / 2 + L * .8, -W * .85, L / 2 + L * .8, W * .85, L / 2 - 1, W * .3].join(' '), fill: 'url(#gr-beam-' + id + ')' }));
      if (parado) car.setAttribute('pointer-events', 'none');
      corpo.appendChild(sv('rect', { x: -L / 2, y: -W / 2, width: L, height: W, rx: W * .34, fill: '#070d1c', stroke: cor, 'stroke-width': 1.3 * E }));
      corpo.appendChild(sv('rect', { x: -L * .16, y: -W * .36, width: L * .34, height: W * .72, rx: W * .16, fill: cor, 'fill-opacity': .22, stroke: cor, 'stroke-width': .6 * E }));
      corpo.appendChild(sv('polygon', { points: [L * .2, -W * .33, L * .33, -W * .23, L * .33, W * .23, L * .2, W * .33].join(' '), fill: cor, 'fill-opacity': .6 }));
      [-1, 1].forEach(sg => {
        corpo.appendChild(sv('circle', { cx: L / 2 - 1.6 * E, cy: sg * W * .3, r: Math.max(1.1 * E, W * .09), fill: '#fff' }));
        corpo.appendChild(sv('rect', { x: -L / 2 + .4 * E, y: sg * W * .3 - .9 * E, width: 1.6 * E, height: 1.8 * E, fill: '#ff3b5c' }));
      });
      car.appendChild(corpo); return car;
    }
    function encerrarAnimacoes() {
      if (trocaInterna) return;
      const f = fila.splice(0); f.forEach(it => { adiar.delete(it.id); refreshVaga(it.id); it.res(); });
      [...ativos].forEach(a => a.fim(true)); ativos.clear(); toast.style.opacity = 0;
    }
    function enfileirar(id, cor) { return new Promise(res => { fila.push({ id, cor, res }); if (!rodando) rodar(); }); }
    async function rodar() { rodando = true; try { while (fila.length) { const it = fila.shift(); await animarEntrada(it.id, { cor: it.cor }); it.res(); } } finally { rodando = false; } }
    // anima um trecho numa garagem já desenhada; resolve quando termina (ou é cancelado)
    function animarTrecho(g, t, cor, o) {
      const E = g.escala || 1, pts = t.pts, uid = ++seqCarro;
      const cum = [0], fat = [], ramp = []; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y); cum.push(cum[i - 1] + l); const mx = (pts[i].x + pts[i - 1].x) / 2, my = (pts[i].y + pts[i - 1].y) / 2; const emR = t.rampas.some(r => mx >= r.x && mx <= r.x + r.w && my >= r.y && my <= r.y + r.h); ramp.push(emR); fat.push(emR ? .45 : (t.revFrom !== undefined && i >= t.revFrom) ? (i - t.revFrom < 2 ? .2 : .55) : 1); }
      const total = cum[cum.length - 1] || 1, vcum = [0]; fat.forEach((f, i) => vcum.push(vcum[i] + (cum[i + 1] - cum[i]) / f)); const vtot = vcum[vcum.length - 1] || 1;
      const ref = o.ref, Lv = Math.max(ref.w, ref.h), Sv = Math.min(ref.w, ref.h), Lc = Lv * .72, Wc = Sv * .52;
      const posS = s => { s = Math.max(0, Math.min(total, s)); let i = 1; while (i < cum.length - 1 && cum[i] < s) i++; const tt = (s - cum[i - 1]) / ((cum[i] - cum[i - 1]) || 1); return { x: pts[i - 1].x + (pts[i].x - pts[i - 1].x) * tt, y: pts[i - 1].y + (pts[i].y - pts[i - 1].y) * tt, seg: i - 1 }; };
      const sDeV = v => { v = Math.max(0, Math.min(vtot, v)); let i = 1; while (i < vcum.length - 1 && vcum[i] < v) i++; return cum[i - 1] + (v - vcum[i - 1]) * fat[i - 1]; };
      const trilha = sv('path', { class: 'gr-trail', d: 'M' + pts.map(p => r1(p.x) + ' ' + r1(p.y)).join('L'), stroke: cor, 'stroke-width': 1.6 * E, opacity: .55 });
      trilha.style.filter = 'drop-shadow(0 0 3px ' + cor + ')'; trilha.setAttribute('stroke-dasharray', '0 ' + total);
      const car = desenharCarro(Lc, Wc, E, cor, uid); car.style.opacity = 0;
      camadaCarros.append(trilha, car);
      const dur = Math.max(1100, Math.min(9000, vtot / (185 * E) * 1000)), t0 = performance.now(); let fimOk = false, raf = 0, resolver, ultimoPuff = 0;
      const prom = new Promise(r => { resolver = r; });
      const sai = (rapido) => { car.style.transition = 'opacity ' + (rapido ? .2 : .5) + 's'; car.style.opacity = 0; trilha.style.opacity = 0; setTimeout(() => { car.remove(); trilha.remove(); }, 1200); };
      const fim = (forcado) => {
        if (fimOk) return; fimOk = true; cancelAnimationFrame(raf); ativos.delete(anim);
        if (forcado) { car.remove(); trilha.remove(); } else if (t.ultima && o.simular) setTimeout(() => sai(false), 650); else if (t.ultima) setTimeout(() => { car.remove(); trilha.remove(); }, 80); else sai(true);
        resolver(forcado ? 'cancelado' : 'ok');
      };
      const anim = { fim }; ativos.add(anim);
      const ini = !!o.easeIni, fm = !!o.easeFim;
      const quadro = now => {
        if (fimOk) return; const k = Math.min(1, (now - t0) / dur);
        const e = ini && fm ? (k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2) : ini ? k * k : fm ? 1 - (1 - k) * (1 - k) : k;
        const s = sDeV(vtot * (.45 * k + .55 * e)), p = posS(s), a = posS(s - Lc * .5), b = posS(s + Lc * .5), sobe = ramp[p.seg], rv = t.revFrom !== undefined && p.seg + 1 >= t.revFrom;
        let px = p.x, py = p.y, esc = 1, ang;
        if (rv) ang = Math.atan2(pts[p.seg + 1].y - pts[p.seg].y, pts[p.seg + 1].x - pts[p.seg].x) * 180 / Math.PI + 180;      // dando ré: o nariz aponta para o lado oposto ao movimento
        else { let bb = b; if (t.revFrom !== undefined && b.seg + 1 >= t.revFrom) bb = pts[t.revFrom - 1]; ang = Math.atan2(bb.y - a.y, bb.x - a.x) * 180 / Math.PI; }
        if (sobe) { // esforço na subida: treme, inclina um pouco e sopra fumaça
          const tt = now / 1000, tr = Math.sin(tt * 55) * .55 * E, th = ang * Math.PI / 180;
          px += -Math.sin(th) * tr; py += Math.cos(th) * tr; ang += Math.sin(tt * 38) * 1.6; esc = 1.07;
          if (now - ultimoPuff > 110) { ultimoPuff = now; puff(px - Math.cos(th) * Lc * .55, py - Math.sin(th) * Lc * .55, E, cor); }
        }
        car.setAttribute('transform', 'translate(' + r1(px) + ' ' + r1(py) + ') rotate(' + r1(ang) + ') scale(' + esc + ')');
        car.style.opacity = Math.min(o.fadeIni === false ? 1 : Math.min(1, k * 8), t.ultima ? 1 : Math.min(1, (1 - k) * 8));
        { const a0 = Math.max(0, s - 34 * E); trilha.setAttribute('stroke-dasharray', (s - a0) + ' ' + (total * 2)); trilha.setAttribute('stroke-dashoffset', -a0); }
        t.angFinal = ang;
        if (k >= 1) fim(false); else raf = requestAnimationFrame(quadro);
      };
      raf = requestAnimationFrame(quadro);
      return prom;
    }
    function puff(x, y, E, cor) {
      if (!camadaCarros) return; const c = sv('circle', { cx: x + (Math.random() - .5) * 2 * E, cy: y + (Math.random() - .5) * 2 * E, r: 1.4 * E, fill: cor, opacity: .55 }); c.style.transition = 'r .7s ease-out, opacity .7s ease-out'; camadaCarros.insertBefore(c, camadaCarros.firstChild);
      requestAnimationFrame(() => requestAnimationFrame(() => { c.setAttribute('r', 4.2 * E); c.style.opacity = 0; })); setTimeout(() => c.remove(), 800);
    }
    // viagem completa: portão (Térreo) -> sobe T -> G1 -> G2 -> G3 -> vaga. Cada garagem é mostrada em sequência.
    function animarEntrada(id, o) {
      o = o || {}; const v = vagaDe(id);
      if (!v) return Promise.resolve();
      const cor = o.cor || (typeof opts.corCarro === 'function' ? opts.corCarro() : opts.corCarro) || corNeon();
      if (!o.simular) corPlaca[id] = cor;
      const fimViagem = () => { adiar.delete(id); refreshVaga(id); };
      const plano = planoViagem(v); let cancelado = false;
      if (!o.simular) adiar.add(id);
      const viagem = { fim: () => { cancelado = true; ativos.delete(viagem); toast.style.opacity = 0; fimViagem(); } };
      ativos.add(viagem);
      return (async () => {
        for (let k = 0; k < plano.length && !cancelado; k++) {
          const t = plano[k];
          if (atual !== t.gid) { trocaInterna = true; try { mostrar(t.gid); } finally { trocaInterna = false; } }
          const g = G(), ref = g.vagas[0] || v;
          if (!camadaCarros) break;
          if (t.destino) { toast.textContent = '⬆ Subindo para ' + (t.destino === 'T' ? 'o Térreo' : 'a garagem ' + t.destino); toast.style.opacity = 1; } else toast.style.opacity = 0;
          const r = await animarTrecho(g, t, cor, { ref, easeIni: k === 0, easeFim: t.ultima, fadeIni: true, simular: !!o.simular });
          if (r === 'cancelado') { cancelado = true; break; }
        }
        ativos.delete(viagem); toast.style.opacity = 0;
        if (!cancelado) {
          if (!o.simular && plano.length) anguloVaga[id] = r1(plano[plano.length - 1].angFinal || 0);
          fimViagem();
          const n = nodes[id]; if (n) { n.style.setProperty('--neon', cor); n.classList.remove('chegou'); void n.getBoundingClientRect(); n.classList.add('chegou'); setTimeout(() => n.classList.remove('chegou'), 1400); }
        }
      })();
    }

    /* ---------- modo normal (placas) ---------- */
    function atualizarPainel() {
      const v = selecionada ? vagaDe(selecionada) : null;
      if (!v) {
        info.innerHTML = '<b>Selecione uma vaga</b><small>Clique em qualquer vaga do mapa para ver os detalhes' + (opts.editavel === false ? '.' : ' e associar uma placa.') + '</small>';
        inp.value = ''; inp.disabled = bSalvar.disabled = bLimpar.disabled = bSim.disabled = true; return;
      }
      info.innerHTML = '';
      info.appendChild(el('b', { text: (v.garagem === 'T' ? 'Térreo' : 'Garagem ' + v.garagem) + ' — ' + rotulo(v) }));
      info.appendChild(el('small', { text: 'id: ' + v.id + (placas[v.id] ? '  •  placa atual: ' + fmtPlaca(placas[v.id]) : '  •  sem placa associada') }));
      inp.value = placas[v.id] ? fmtPlaca(placas[v.id]) : ''; inp.disabled = bSalvar.disabled = bSim.disabled = false; bLimpar.disabled = !placas[v.id];
    }
    function selecionar(id) {
      Object.values(nodes).forEach(n => n.classList.remove('sel'));
      if (id === selecionada) { selecionada = null; atualizarPainel(); if (opts.onSelect) opts.onSelect(null, null); return; }
      selecionada = id;
      if (nodes[id]) nodes[id].classList.add('sel');
      atualizarPainel();
      const v = vagaDe(id);
      if (opts.onSelect && v) opts.onSelect(v, placas[id] || null);
    }
    function setPlaca(id, placa, o) {
      const p = normPlaca(placa), ant = placas[id];
      if (p) placas[id] = p; else delete placas[id];
      const anima = pronto && !editando && p && !ant && (o && o.animar !== undefined ? o.animar : opts.animar !== false);
      atualizarContagem(); if (selecionada === id) atualizarPainel();
      if (anima) {
        const v = vagaDe(id);
        if (v && v.garagem !== atual && opts.seguirEntrada === false) { refreshVaga(id); return Promise.resolve(); }
        const cor = (o && o.cor) || (typeof opts.corCarro === 'function' ? opts.corCarro() : opts.corCarro) || corNeon();
        corPlaca[id] = cor; adiar.add(id);
        return enfileirar(id, cor);
      }
      refreshVaga(id);
      return Promise.resolve();
    }
    function salvar() {
      if (!selecionada) return;
      const p = normPlaca(inp.value);
      if (!p) { inp.focus(); return; }
      setPlaca(selecionada, p);
      if (opts.onPlacaChange) opts.onPlacaChange(vagaDe(selecionada), p);
    }
    function limpar() {
      if (!selecionada) return;
      setPlaca(selecionada, '');
      if (opts.onPlacaChange) opts.onPlacaChange(vagaDe(selecionada), null);
    }

    /* ---------- editor ---------- */
    const snapshot = () => JSON.stringify(GARAGENS);
    function pushUndo() { undo.push(snapshot()); if (undo.length > 100) undo.shift(); redo = []; }
    const ORDEM = ['S1', 'T', 'G1', 'G2', 'G3'], ordenar = () => { const k = g => { const i = ORDEM.indexOf(g.id); return i < 0 ? 99 : i; }; GARAGENS.sort((a, b) => k(a) - k(b)); };
    function restaurar(js) { const arr = JSON.parse(js); GARAGENS.length = 0; arr.forEach(g => GARAGENS.push(g)); ordenar(); montarSelect(); garantirIds(); [...selSet].forEach(id => { if (!achaItem(id)) selSet.delete(id); }); }
    function desfazer() { if (!undo.length) return; redo.push(snapshot()); restaurar(undo.pop()); commit(false); }
    function refazer() { if (!redo.length) return; undo.push(snapshot()); restaurar(redo.pop()); commit(false); }
    function commit(refit) {
      if (refit !== false) ajustarParede(G());
      try { localStorage.setItem(CHAVE, snapshot()); } catch (e) { }
      if (opts.onLayoutChange) opts.onLayoutChange(GARAGENS);
      desenhar(); montarProps();
    }
    function svgPt(e) {
      const svg = stage.querySelector('svg'), pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
      return pt.matrixTransform(svg.getScreenCTM().inverse());
    }
    const escalaPx = () => stage.querySelector('svg').getScreenCTM().a;

    function iniciarArrasto(e, id) {
      if (e.button !== 0) return;
      e.preventDefault();
      const multi = e.shiftKey || e.ctrlKey || e.metaKey;
      if (multi) { if (selSet.has(id)) selSet.delete(id); else selSet.add(id); desenhar(); montarProps(); return; }
      if (!selSet.has(id)) { selSet.clear(); selSet.add(id); desenhar(); montarProps(); }
      const g = G(), orig = new Map();
      itens(g).forEach(i => { if (selSet.has(i.o.id)) orig.set(i.o.id, { x: i.o.x, y: i.o.y }); });
      drag = { start: svgPt(e), orig, moved: false, antes: snapshot() };
      window.addEventListener('pointermove', moverArrasto); window.addEventListener('pointerup', fimArrasto, { once: true });
    }
    function moverArrasto(e) {
      if (!drag) return;
      const p = svgPt(e); let dx = p.x - drag.start.x, dy = p.y - drag.start.y;
      if (!drag.moved) { if (Math.hypot(dx, dy) * escalaPx() < 4) return; drag.moved = true; }
      const g = G(), E = g.escala || 1, thr = 5 * E;
      const sels = itens(g).filter(i => drag.orig.has(i.o.id)), outros = itens(g).filter(i => !drag.orig.has(i.o.id));
      let gx0 = 1e9, gy0 = 1e9, gx1 = -1e9, gy1 = -1e9;
      sels.forEach(i => { const o = drag.orig.get(i.o.id); gx0 = Math.min(gx0, o.x); gy0 = Math.min(gy0, o.y); gx1 = Math.max(gx1, o.x + i.o.w); gy1 = Math.max(gy1, o.y + i.o.h); });
      if (!e.altKey) {
        let bx = null, by = null;
        outros.forEach(i => {
          const o = i.o, ox0 = o.x, ox1 = o.x + o.w, oy0 = o.y, oy1 = o.y + o.h;
          if (oy1 > gy0 + dy - 20 * E && oy0 < gy1 + dy + 20 * E) [[gx0 + dx, ox0], [gx0 + dx, ox1], [gx1 + dx, ox0], [gx1 + dx, ox1]].forEach(([a, t]) => { const d = t - a; if (Math.abs(d) <= thr && (bx === null || Math.abs(d) < Math.abs(bx))) bx = d; });
          if (ox1 > gx0 + dx - 20 * E && ox0 < gx1 + dx + 20 * E) [[gy0 + dy, oy0], [gy0 + dy, oy1], [gy1 + dy, oy0], [gy1 + dy, oy1]].forEach(([a, t]) => { const d = t - a; if (Math.abs(d) <= thr && (by === null || Math.abs(d) < Math.abs(by))) by = d; });
        });
        if (bx !== null) dx += bx; if (by !== null) dy += by;
      }
      sels.forEach(i => { const o = drag.orig.get(i.o.id); i.o.x = r1(o.x + dx); i.o.y = r1(o.y + dy); });
      desenhar();
    }
    function fimArrasto() {
      window.removeEventListener('pointermove', moverArrasto);
      if (drag && drag.moved) { undo.push(drag.antes); if (undo.length > 100) undo.shift(); redo = []; commit(true); }
      drag = null;
    }
    function iniciarMarquee(e) {
      if (e.button !== 0) return;
      const p = svgPt(e), base = (e.shiftKey || e.ctrlKey || e.metaKey) ? new Set(selSet) : new Set();
      if (!base.size) selSet.clear();
      marquee = { x0: p.x, y0: p.y, x1: p.x, y1: p.y };
      const mv = ev => {
        const q = svgPt(ev); marquee.x1 = q.x; marquee.y1 = q.y;
        const x0 = Math.min(marquee.x0, marquee.x1), x1 = Math.max(marquee.x0, marquee.x1), y0 = Math.min(marquee.y0, marquee.y1), y1 = Math.max(marquee.y0, marquee.y1);
        selSet.clear(); base.forEach(id => selSet.add(id));
        itens(G()).forEach(i => { const o = i.o; if (o.x < x1 && o.x + o.w > x0 && o.y < y1 && o.y + o.h > y0) selSet.add(o.id); });
        desenhar(); atualizarContagem();
      };
      const up = () => { window.removeEventListener('pointermove', mv); marquee = null; desenhar(); montarProps(); };
      window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up, { once: true });
      desenhar(); montarProps();
    }
    function selecionados() { return itens(G()).filter(i => selSet.has(i.o.id)); }
    function mover(dx, dy) { const s = selecionados(); if (!s.length) return; pushUndo(); s.forEach(i => { i.o.x = r1(i.o.x + dx); i.o.y = r1(i.o.y + dy); }); commit(true); }
    function girar() {
      const s = selecionados(); if (!s.length) return; pushUndo();
      let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
      s.forEach(i => { x0 = Math.min(x0, i.o.x); y0 = Math.min(y0, i.o.y); x1 = Math.max(x1, i.o.x + i.o.w); y1 = Math.max(y1, i.o.y + i.o.h); });
      const gx = (x0 + x1) / 2, gy = (y0 + y1) / 2;
      s.forEach(i => { const o = i.o, cx = o.x + o.w / 2, cy = o.y + o.h / 2, nx = gx - (cy - gy), ny = gy + (cx - gx), w = o.h, h = o.w; o.w = w; o.h = h; o.x = r1(nx - w / 2); o.y = r1(ny - h / 2); if (o.dir) o.dir = { n: 'e', e: 's', s: 'w', w: 'n' }[o.dir]; if (o.pts) o.pts = o.pts.map(p => ({ x: r1(o.w - p.y), y: r1(p.x) })); });
      commit(true);
    }
    function excluir() {
      const s = selecionados(); if (!s.length) return; pushUndo(); const g = G();
      s.forEach(i => { if (i.k === 'v') { g.vagas.splice(g.vagas.indexOf(i.o), 1); delete placas[i.o.id]; } else g.decor.splice(g.decor.indexOf(i.o), 1); });
      selSet.clear(); commit(true);
    }
    function duplicar() {
      const s = selecionados(); if (!s.length) return; pushUndo(); const g = G(), E = g.escala || 1, novos = [];
      s.forEach(i => {
        const c = JSON.parse(JSON.stringify(i.o)); c.x = r1(c.x + 10 * E); c.y = r1(c.y + 10 * E);
        if (i.k === 'v') { let n = 2, base = i.o.id; while (idExiste(base + '-c' + n)) n++; c.id = base + '-c' + n; g.vagas.push(c); }
        else { let n = 1; while (idExiste(g.id + '-d' + (g.decor.length + n))) n++; c.id = g.id + '-d' + (g.decor.length + n); g.decor.push(c); }
        novos.push(c.id);
      });
      selSet.clear(); novos.forEach(id => selSet.add(id)); commit(true);
    }
    function adicionar(tipo) {
      pushUndo(); const g = G(), E = g.escala || 1, vb = vbAtual(g).split(' ').map(Number), cx = vb[0] + vb[2] / 2, cy = vb[1] + vb[3] / 2;
      let it;
      if (tipo === 'vaga') {
        const cont = {}; g.vagas.forEach(v => { const k = v.w + 'x' + v.h; cont[k] = (cont[k] || 0) + 1; });
        const best = Object.keys(cont).sort((a, b) => cont[b] - cont[a])[0] || (44 * E + 'x' + 80 * E), [w, h] = best.split('x').map(Number);
        let n = 1; while (idExiste(g.id + '-NOVA' + n)) n++;
        it = { id: g.id + '-NOVA' + n, vaga: 'NOVA' + n, apto: null, extra: false, tipo: 'normal', x: r1(cx - w / 2), y: r1(cy - h / 2), w, h }; g.vagas.push(it);
      } else {
        const rampa = tipo === 'rampa', circ = tipo === 'circ', port = tipo === 'portao', w = (rampa ? 100 : circ ? 120 : port ? 44 : 80) * E, h = (rampa ? 60 : circ ? 50 : port ? 7 : 50) * E;
        let n = g.decor.length + 1; while (idExiste(g.id + '-d' + n)) n++;
        it = { t: rampa ? 'hatch' : circ ? 'circ' : port ? 'portao' : 'room', id: g.id + '-d' + n, x: r1(cx - w / 2), y: r1(cy - h / 2), w, h, label: rampa ? 'RAMPA' : circ ? '' : port ? 'PORTÃO' : 'QUARTO' };
        if (rampa) it.dir = w >= h ? 'e' : 'n';
        g.decor.push(it);
      }
      selSet.clear(); selSet.add(it.id); commit(true);
    }
    function aplicar(fn) { const s = selecionados(); if (!s.length) return; pushUndo(); fn(s); commit(true); }

    function campo(rot, valor, onChange, tipo, extra) {
      const i = el('input', Object.assign({ class: 'gr-f', value: valor == null ? '' : valor, type: tipo || 'text' }, extra || {}));
      i.addEventListener('change', () => onChange(i.value, i));
      return el('label', { class: 'gr-lab' }, [el('span', { text: rot }), i]);
    }
    function montarProps() {
      atualizarContagem();
      props.textContent = '';
      const s = selecionados();
      if (!s.length) { props.appendChild(el('div', { class: 'gr-note', text: 'Nada selecionado. Clique num item ou arraste na área vazia para selecionar vários.' + (aviso ? '  ' + aviso : '') })); return; }
      if (s.length > 1) {
        props.appendChild(el('div', { class: 'gr-note', text: s.length + ' itens selecionados — arraste para mover todos juntos, R gira o grupo.' }));
        const row = el('div', { class: 'gr-row' });
        row.appendChild(campo('Largura (todos)', '', v => { const n = parseFloat(v); if (n > 0) aplicar(ss => ss.forEach(i => i.o.w = n)); }, 'number', { step: '1', placeholder: 'manter' }));
        row.appendChild(campo('Altura (todos)', '', v => { const n = parseFloat(v); if (n > 0) aplicar(ss => ss.forEach(i => i.o.h = n)); }, 'number', { step: '1', placeholder: 'manter' }));
        props.appendChild(row); return;
      }
      const i = s[0], o = i.o, row = el('div', { class: 'gr-row' });
      if (i.k === 'v') {
        row.appendChild(campo('ID (chave no banco)', o.id, (v, inp_) => {
          v = v.trim();
          if (!v || idExiste(v, o)) { aviso = '⚠ ID vazio ou já usado.'; inp_.value = o.id; montarProps(); return; }
          aviso = ''; aplicar(() => { if (placas[o.id]) { placas[v] = placas[o.id]; delete placas[o.id]; } selSet.delete(o.id); o.id = v; selSet.add(v); });
        }));
        row.appendChild(campo('Nome da vaga', o.vaga, v => aplicar(() => { o.vaga = v.trim() || null; })));
        row.appendChild(campo(o.tipo === 'loja' ? 'Texto (loja)' : 'Apto', o.apto || (o.tipo === 'loja' ? o.reservada : ''), v => aplicar(() => { o.apto = v.trim() || null; })));
        const sl = el('select', { class: 'gr-f' }); [['normal', 'Normal'], ['pcd', 'Deficiente'], ['loja', 'Loja'], ['luso', 'Luso']].forEach(([k, t]) => { const op = el('option', { value: k, text: t }); if (o.tipo === k) op.selected = true; sl.appendChild(op); });
        sl.addEventListener('change', () => aplicar(() => { o.tipo = sl.value; if (sl.value === 'luso' && !o.uso) o.uso = 'LUSO'; }));
        row.appendChild(el('label', { class: 'gr-lab' }, [el('span', { text: 'Tipo' }), sl]));
        const ck = el('input', { type: 'checkbox' }); ck.checked = !!o.extra; ck.addEventListener('change', () => aplicar(() => { o.extra = ck.checked; }));
        row.appendChild(el('label', { class: 'gr-lab gr-ck' }, [ck, el('span', { text: 'Vaga extra (E)' })]));
      } else if (o.t === 'pista') {
        row.appendChild(campo('Largura da pista', r1(o.lw || 30), v => { const n = parseFloat(v); if (n > 4) aplicar(() => { o.lw = n; }); }, 'number', { step: '1' }));
        props.appendChild(row); props.appendChild(el('div', { class: 'gr-note', text: 'Pista desenhada: arraste para mover, R gira, Del apaga. Com ao menos uma pista na garagem, os carros só andam pelas pistas (e rampas).' + (aviso ? '  ' + aviso : '') })); return;
      } else {
        row.appendChild(campo('Texto', o.label, v => aplicar(() => { o.label = v; })));
        const sl = el('select', { class: 'gr-f' }); [['room', 'Quarto / sala'], ['hatch', 'Rampa'], ['core', 'Elevador / escada'], ['circ', 'Circulação'], ['portao', 'Portão']].forEach(([k, t]) => { const op = el('option', { value: k, text: t }); if (o.t === k) op.selected = true; sl.appendChild(op); });
        sl.addEventListener('change', () => aplicar(() => { o.t = sl.value; }));
        row.appendChild(el('label', { class: 'gr-lab' }, [el('span', { text: 'Tipo' }), sl]));
        if (ehRampa(o)) {
          const sd = el('select', { class: 'gr-f' }); [['n', '↑ para cima'], ['s', '↓ para baixo'], ['e', '→ para direita'], ['w', '← para esquerda']].forEach(([k, t]) => { const op = el('option', { value: k, text: t }); if ((o.dir || (o.w >= o.h ? 'e' : 'n')) === k) op.selected = true; sd.appendChild(op); });
          sd.addEventListener('change', () => aplicar(() => { o.dir = sd.value; }));
          row.appendChild(el('label', { class: 'gr-lab' }, [el('span', { text: 'Sentido da subida (SOBE→CHEGA)' }), sd]));
          const sb = el('select', { class: 'gr-f' }); [['', '— nenhuma —']].concat(GARAGENS.map(x => [x.id, x.id === 'T' ? 'Térreo' : 'Garagem ' + x.nome])).forEach(([k, t]) => { const op = el('option', { value: k, text: t }); if ((o.sobe || '') === k) op.selected = true; sb.appendChild(op); });
          sb.addEventListener('change', () => aplicar(() => { if (sb.value) o.sobe = sb.value; else delete o.sobe; }));
          row.appendChild(el('label', { class: 'gr-lab' }, [el('span', { text: 'Subindo por aqui o carro vai para' }), sb]));
        }
      }
      row.appendChild(campo('Largura', r1(o.w), v => { const n = parseFloat(v); if (n > 0) aplicar(() => { o.w = n; }); }, 'number', { step: '1' }));
      row.appendChild(campo('Altura', r1(o.h), v => { const n = parseFloat(v); if (n > 0) aplicar(() => { o.h = n; }); }, 'number', { step: '1' }));
      props.appendChild(row);
      if (aviso) props.appendChild(el('div', { class: 'gr-note', text: aviso }));
    }

    function baixar(nome, texto) {
      const a = el('a', { href: URL.createObjectURL(new Blob([texto], { type: 'application/json' })), download: nome }); document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    }
    function layoutJson() { GARAGENS.forEach(ajustarParede); return JSON.stringify({ versao: 1, geradoEm: new Date().toISOString(), garagens: GARAGENS }, null, 1); }
    function carregarLayout(obj) {
      const arr = Array.isArray(obj) ? obj : obj && obj.garagens; if (!Array.isArray(arr) || !arr.length || !arr.every(g => g.id && Array.isArray(g.vagas) && Array.isArray(g.decor))) throw new Error('arquivo inválido');
      pushUndo(); GARAGENS.length = 0; arr.forEach(g => GARAGENS.push(g)); ordenar(); montarSelect(); garantirIds(); selSet.clear(); vbEdit = null;
      if (!GARAGENS.some(g => g.id === atual)) atual = GARAGENS[0].id;
      commit(false);
    }
    const bPista = el('button', { class: 'gr-tbtn', title: 'Desenhe com o mouse por onde os carros andam (Shift = linha reta)', text: '✏️ Desenhar pista' });
    bPista.addEventListener('click', () => alternarTraco(!tracando));
    function botao(txt, tit, fn, cls) { const b = el('button', { class: 'gr-tbtn ' + (cls || ''), title: tit, text: txt }); b.addEventListener('click', fn); return b; }
    [botao('＋ Vaga', 'Adicionar vaga', () => adicionar('vaga')), botao('＋ Rampa', 'Adicionar rampa', () => adicionar('rampa')), botao('＋ Quarto', 'Adicionar quarto/sala', () => adicionar('quarto')), bPista, botao('＋ Portão', 'Adicionar portão de entrada (onde o carro aparece)', () => adicionar('portao')),
      el('span', { class: 'gr-sep' }),
      botao('⟳ Girar (R)', 'Gira 90° a seleção', girar), botao('⧉ Duplicar', 'Ctrl+D', duplicar), botao('🗑 Excluir', 'Delete', excluir, 'perigo'),
      el('span', { class: 'gr-sep' }),
      botao('↶', 'Desfazer (Ctrl+Z)', desfazer), botao('↷', 'Refazer (Ctrl+Y)', refazer), botao('⤢ Reenquadrar', 'Ajusta o zoom para mostrar tudo', () => { vbEdit = null; desenhar(); }),
      el('span', { class: 'gr-sep' }),
      botao('💾 Salvar layout', 'Baixa um arquivo .json com todas as garagens', () => baixar('layout-garagens.json', layoutJson()), 'prim'),
      botao('📋 Copiar JSON', 'Copia o layout para a área de transferência', () => { const t = layoutJson(); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => { aviso = '✔ JSON copiado.'; montarProps(); }, () => { baixar('layout-garagens.json', t); }); }),
      botao('📂 Carregar', 'Abrir um layout .json salvo', () => fileIn.click()),
      botao('↺ Original', 'Descarta as edições e volta ao layout original do arquivo', () => { if (!confirm('Voltar ao layout original? As edições serão descartadas.')) return; try { localStorage.removeItem(CHAVE); } catch (e) { } pushUndo(); restaurar(ORIGINAL); vbEdit = null; commit(false); })
    ].forEach(n => tb.appendChild(n));
    fileIn.addEventListener('change', () => { const f = fileIn.files[0]; if (!f) return; f.text().then(t => { try { carregarLayout(JSON.parse(t)); } catch (e) { aviso = '⚠ Não consegui abrir: ' + e.message; montarProps(); } fileIn.value = ''; }); });

    function alternarTraco(on) { tracando = on && editando; root.classList.toggle('desenha', tracando); bPista.classList.toggle('prim', tracando); bPista.textContent = tracando ? '✔ Terminar desenho' : '✏️ Desenhar pista'; if (tracando) selSet.clear(); if (editando) { desenhar(); montarProps(); } }
    function alternarEdicao(on) {
      if (!on) alternarTraco(false);
      editando = on; selSet.clear(); vbEdit = null; aviso = '';
      root.classList.toggle('edit', on); bEdit.textContent = on ? '✔ Concluir edição' : '✏️ Editar';
      panel.style.display = on ? 'none' : ''; testBox.style.display = on ? 'none' : ''; bar.style.display = on ? 'none' : ''; editBox.style.display = on ? '' : 'none';
      desenhar(); if (on) montarProps(); else atualizarPainel();
    }
    bEdit.addEventListener('click', () => alternarEdicao(!editando));

    document.addEventListener('keydown', e => {
      if (!editando || !container.contains(root)) return;
      const tag = (e.target.tagName || '').toLowerCase(); if (tag === 'input' || tag === 'select' || tag === 'textarea') return;
      const k = e.key, ctrl = e.ctrlKey || e.metaKey, st = e.shiftKey ? 10 : 1;
      if (ctrl && k.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? refazer() : desfazer(); }
      else if (ctrl && k.toLowerCase() === 'y') { e.preventDefault(); refazer(); }
      else if (ctrl && k.toLowerCase() === 'd') { e.preventDefault(); duplicar(); }
      else if (ctrl && k.toLowerCase() === 'a') { e.preventDefault(); itens(G()).forEach(i => selSet.add(i.o.id)); desenhar(); montarProps(); }
      else if (k.toLowerCase() === 'r' && !ctrl) { e.preventDefault(); girar(); }
      else if (k === 'Delete' || k === 'Backspace') { e.preventDefault(); excluir(); }
      else if (k === 'Escape') { if (tracando) alternarTraco(false); else { selSet.clear(); desenhar(); montarProps(); } }
      else if (k === 'ArrowLeft') { e.preventDefault(); mover(-st, 0); } else if (k === 'ArrowRight') { e.preventDefault(); mover(st, 0); }
      else if (k === 'ArrowUp') { e.preventDefault(); mover(0, -st); } else if (k === 'ArrowDown') { e.preventDefault(); mover(0, st); }
    });
    document.addEventListener('keydown', e => { if (!editando && e.key === 'Escape' && selecionada && container.contains(root) && (e.target.tagName || '').toLowerCase() !== 'input') selecionar(selecionada); });

    function mostrar(id) { if (!GARAGENS.some(g => g.id === id)) return; atual = id; vbEdit = null; selSet.clear(); desenhar(); if (editando) montarProps(); }
    function passo(d) { const i = GARAGENS.findIndex(g => g.id === atual); mostrar(GARAGENS[(i + d + GARAGENS.length) % GARAGENS.length].id); }
    sel.addEventListener('change', () => mostrar(sel.value));
    prev.addEventListener('click', () => passo(-1)); next.addEventListener('click', () => passo(1));
    bSim.addEventListener('click', () => { if (selecionada) animarEntrada(selecionada, { simular: true }); });
    const placaAleatoria = () => { const L = () => String.fromCharCode(65 + Math.floor(Math.random() * 26)), N = () => Math.floor(Math.random() * 10); return L() + L() + L() + N() + L() + N() + N(); };
    bEnv.addEventListener('click', () => {
      let n = Math.max(1, Math.min(30, parseInt(tN.value, 10) || 1)); const gs = tEsc.value === 'atual' ? GARAGENS.filter(g => g.id === atual) : GARAGENS;
      const livres = []; gs.forEach(g => g.vagas.forEach(v => { if (!placas[v.id] && !adiar.has(v.id)) livres.push(v.id); }));
      for (let i = livres.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [livres[i], livres[j]] = [livres[j], livres[i]]; }
      livres.slice(0, n).forEach(id => { testes.add(id); setPlaca(id, placaAleatoria(), { animar: true }); });
    });
    bPar.addEventListener('click', () => { const f = fila.splice(0); f.forEach(it => { adiar.delete(it.id); refreshVaga(it.id); it.res(); }); [...ativos].forEach(a => a.fim(true)); ativos.clear(); toast.style.opacity = 0; });
    bLimp.addEventListener('click', () => { bPar.click(); [...testes].forEach(id => setPlaca(id, '')); testes.clear(); });
    bSalvar.addEventListener('click', salvar); bLimpar.addEventListener('click', limpar);
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') salvar(); });

    // rascunho salvo no navegador (só vale para esta versão do arquivo)
    if (opts.rascunho !== false) { try { const d = localStorage.getItem(CHAVE); if (d) { restaurar(d); if (!GARAGENS.some(g => g.id === atual)) atual = GARAGENS[0].id; } } catch (e) { } }
    desenhar(); atualizarPainel(); pronto = true;
    return {
      mostrar, selecionar: id => { const v = vagaDe(id); if (v) { mostrar(v.garagem); if (selecionada === id) selecionada = null; selecionar(id); } },
      setPlaca, entrar: (id, placa, o) => setPlaca(id, placa, Object.assign({ animar: true }, o)), simular: (id, o) => animarEntrada(id, Object.assign({ simular: true }, o)),
      setPlacas: (m, o) => Object.keys(m || {}).forEach(k => setPlaca(k, m[k], Object.assign({ animar: false }, o))),
      getPlacas: () => Object.assign({}, placas), garagemAtual: () => atual,
      editar: alternarEdicao, getLayout: () => JSON.parse(layoutJson()), setLayout: carregarLayout
    };
  }
  api.mount = mount;
  return api;
});
