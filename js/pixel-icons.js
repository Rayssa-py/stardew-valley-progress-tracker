// Ilustrações raster originais: sem sprites, retratos ou folhas de referência externas.
// Cada item é classificado pelo nome e por sua categoria de coleção.
import {catalogs} from "./catalogos.js?v=6";
const norm=s=>String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/×\s*\d+.*$/,"").trim();
const hash=s=>[...s].reduce((n,c)=>(Math.imul(n,31)+c.codePointAt(0))>>>0,2166136261);
const known=Object.fromEntries(Object.entries(catalogs).flatMap(([g,items])=>items.map(n=>[norm(n),g])));
const P={
 red:["#a83f42","#d85b54","#ff9c81"], orange:["#a75432","#df8742","#ffd192"], gold:["#987332","#d4a844","#ffdf8a"],
 green:["#396c49","#6c9d59","#b4d38b"], teal:["#2e6c69","#58a49b","#a2d9c7"], blue:["#385783","#688fc5","#b6d9ef"],
 purple:["#694579","#946ab0","#d6b2e6"], pink:["#a65073","#df84a0","#ffd1d7"], brown:["#77503b","#b58156","#e5ba87"],
 cream:["#a68a6d","#dfccb1","#fff4db"], gray:["#5d6470","#929da7","#d9e1dd"], dark:["#4f4651","#766879","#aca2b3"],
 coral:["#a85843","#e3916e","#ffcab1"], black:["#333743","#585966","#9d9aac"]
};
const tint=(n,keys=Object.keys(P))=>keys[n%keys.length];
function raster(size=32){
 const pix=Array(size*size).fill(null), ink="#493537";
 const put=(x,y,c)=>{x=Math.floor(x);y=Math.floor(y);if(x>=0&&y>=0&&x<size&&y<size)pix[y*size+x]=c};
 const rect=(x,y,w,h,c)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)put(i,j,c)};
 const ell=(cx,cy,rx,ry)=>(x,y)=>((x-cx)/rx)**2+((y-cy)/ry)**2<=1;
 const box=(x,y,w,h)=>(i,j)=>i>=x&&i<x+w&&j>=y&&j<y+h;
 const pg=pts=>(x,y)=>{let yes=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const a=pts[i],b=pts[j];if(((a[1]>y)!=(b[1]>y))&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])yes=!yes}return yes};
 const line=(x1,y1,x2,y2,width,c)=>{const dx=x2-x1,dy=y2-y1,d=dx*dx+dy*dy;for(let y=0;y<size;y++)for(let x=0;x<size;x++){const t=d?Math.max(0,Math.min(1,((x-x1)*dx+(y-y1)*dy)/d)):0;if((x-x1-t*dx)**2+(y-y1-t*dy)**2<=width*width/4)put(x,y,c)}};
 const flat=(fn,c)=>{for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(fn(x,y))put(x,y,c)};
 const shape=(fn,key,outline=ink)=>{
  const [shade,base,light]=P[key]||P.brown;let minX=size,minY=size,maxX=0,maxY=0;
  for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(fn(x,y)){minX=Math.min(minX,x);minY=Math.min(minY,y);maxX=Math.max(maxX,x);maxY=Math.max(maxY,y)}
  for(let y=minY;y<=maxY;y++)for(let x=minX;x<=maxX;x++)if(fn(x,y)){
   if(!fn(x-1,y)||!fn(x+1,y)||!fn(x,y-1)||!fn(x,y+1)){put(x,y,outline);continue}
   const pos=(x-minX)/Math.max(1,maxX-minX)*.45+(y-minY)/Math.max(1,maxY-minY)*.55;
   put(x,y,pos>.72?shade:pos<.34?light:base);
  }
 };
 return {pix,size,put,rect,ell,box,pg,line,flat,shape,ink};
}
const itemRules=[
 ["apple","red",/maca/],["citrus","purple",/ameixa/],["pear","green",/pera/],["tomato","red",/tomate/],["citrus","orange",/laranja|damasco|pessego/],["pomegranate","red",/roma/],["cherry","red",/cereja(?! de joia)/],["berry","red",/morango/],
 ["cluster","purple",/uva|amora(?!-silvestre)|mirtilo/],["cluster","red",/oxicoco|amora-silvestre|cafe de jardim/],["berry","gold",/cereja de joia/],["berry","blue",/fruta de cristal|fruta antiga/],
 ["banana","gold",/banana/],["mango","orange",/manga/],["coconut","brown",/coco(?!.*(inhame|dourado))/],["pineapple","gold",/abacaxi/],["starfruit","gold",/carambola/],["cactus","pink",/frut[oa] do cacto/],["melon","green",/melao/],["pumpkin","orange",/abobora/],
 ["leek","red",/ruibarbo/],["carrot","orange",/cenoura/],["root","cream",/raiz-forte|chirivia|raiz de inverno/],["root","red",/rabanete|beterraba/],["tuber","brown",/batata|inhame|gengibre/],["leek","green",/alho-poro|cebolinha/],["bulb","cream",/^alho$/],["corn","gold",/milho/],["pepper","red",/pimenta/],["eggplant","purple",/berinjela/],["broccoli","green",/brocolis/],["broccoli","cream",/couve-flor/],["cabbage","purple",/repolho roxo/],["cabbage","green",/couve|repolho|acelga|alcachofra/],["bean","green",/^vagem|abobrinha/],["leaves","green",/samambaia|folhas|fibra|musgo|algas|lupulo|semente de arvore|broto/],["grain","gold",/trigo|amaranto|arroz nao moido|feno|palha/],
 ["mushroom","red",/cogumelo vermelho|cogumelo de magma/],["mushroom","purple",/cogumelo roxo/],["mushroom","brown",/cogumelo|morel|cantarelo|trufa/],["flower","gold",/girassol|narciso|dente-de-leao/],["flower","purple",/acafrao|jasmim-azul/],["flower","pink",/rosa-de-fada|ervilha-de-cheiro|flor-micanga|tulipa|papoula|flor/],["nut","brown",/avela|bolota|pinha|grao de cafe|nozes/],["holly","red",/azevinho/],
 ["egg","black",/ovo nulo/],["egg","brown",/ovo.*marrom/],["egg","cream",/^ovo/],["milk","cream",/leite/],["cheese","gold",/queijo/],["yarn","cream",/^la$|tecido/],["feather","teal",/pena de pato/],
 ["jar","brown",/alcatrao|fruta seca|passas/],["jar","gold",/mel|xarope|seiva|resina/],["jar","green",/picles|maionese|ovas/],["jar","purple",/geleia|caviar|tinta de lula/],["bottle","green",/oleo|elixir|cha verde|tonico/],["bottle","purple",/vinho|suco|hidromel|cerveja|pale ale|pina colada|almiscar/],
 ["gem","purple",/ametista/],["gem","green",/esmeralda|jade|pedra de limao/],["gem","blue",/agua-marinha|diamante|lagrima congelada/],["gem","red",/rubi|quartzo de fogo/],["gem","gold",/topazio|olho de tigre/],["gem","cream",/quartzo|cristal de terra/],["gem","teal",/fragmento prismatico/],["pearl","cream",/perola/],["bar","gold",/barra de ouro/],["bar","orange",/barra de cobre/],["bar","purple",/barra de iridio/],["bar","green",/barra radioativa/],["bar","gray",/barra|quartzo refinado/],["rock","black",/carvao|obsidiana/],["rock","orange",/minerio de cobre|fragmento de brasa/],["rock","purple",/minerio de iridio/],["rock","green",/minerio radioativo/],["rock","gray",/minerio|geodo|pedra|argila/],
 ["wood","brown",/madeira|tronco/],["shell","coral",/concha|coral/],["urchin","purple",/ourico-do-mar/],["bone","cream",/osso|pe de coelho|dente de dragao|esqueleto|fos sil/],["creature","brown",/carne de inseto|file de inseto/],["wing","purple",/asa de morcego/],["orb","green",/gosma/],["orb","gold",/essencia solar/],["orb","purple",/essencia nula/],["battery","teal",/pilhas|bateria/],
 ["scroll","cream",/pergaminho|recado|pedaço de diario/],["doll","coral",/boneco|caixa de fada/],["book","brown",/livro|compendio|manual|catalogo|periodico|semanario/],["coin","gold",/pagamento|ouros|moeda/],["star","gold",/fruta-estrela|po de fada|doce-pedra/],
 ["ring","gold",/anel/],["hook","gray",/anzol|isca|boia|covo/],["fence","brown",/cerca|portao/],["floor","brown",/piso|caminho/],["bag","green",/fertilizante|solo |sementes/],["sprinkler","gray",/aspersor/],["chest","brown",/bau/],["sign","brown",/placa/],["lamp","gold",/tocha|braseiro|poste de luz|fogueira/],["machine","gray",/maquina|prensa|fornalha|forno|carvoaria|incubador|desidratador|gerador|esmagador|moedor|mini.?forja|cristalario/],
 ["jar","brown",/barril/],["totem","brown",/totem|obelisco|estatua/],["clock","gold",/relogio/],["scarecrow","brown",/espantalho/],["pot","brown",/vaso de jardim/],["tool","gray",/bigorna|funil|escadaria|torneirinha|painel solar|computador|bloco de flauta|jukebox|para-raios|camera/]
];
const foodRules=[
 ["cake","brown",/bolo de chocolate/],["cake","pink",/bolo rosa/],["pie","gold",/torta|bolinho de papoula/],["pizza","gold",/pizza/],["pancake","gold",/panquecas/],["cookie","brown",/biscoito/],["bread","gold",/pao|brusqueta/],["salad","green",/salada/],["eggplate","cream",/ovo frito|omelete|cafe da manha/],["pasta","red",/espaguete|ravioli/],["sushi","teal",/hossomaki|sashimi/],["burger","brown",/hamburguer/],["taco","gold",/taco|tortilha/],["cup","brown",/cafe expresso|ginger ale/],["icecream","cream",/sorvete/],["dessert","cream",/pudim|arroz doce|poi/],["soup","orange",/sopa|ensopado|guisado|bisque|caldo|curry/],["plate","gold",/peixe|salm[aã]o|carpa|achiga|lula|enguia|lagosta|camarao|caranguejo/],["plate","green",/prato|refogado|legumes|risoto|recheio/],["plate","brown",/frito|torradas|cobertura|molho|doce|almoco|re feicao/]
];
function choose(name,group){
 const n=norm(name),id=hash(n);let g=group;
 if(!["fishing","cooking","crafting","shipping","obelisks","clock","monsters","stardrops"].includes(g))g=known[n]||({fish:"fishing"})[g]||g;
 if(g==="stardrops")return ["star",tint(id,["gold","purple","blue"])];
 if(g==="monsters")return [/morcego/.test(n)?"wing":/esqueleto/.test(n)?"bone":/caranguejo/.test(n)?"crab":"creature",tint(id,["purple","red","green","gray"])];
 if(g==="fishing"||/^(baiacu|anchova|atum|sardinha|brema|achiga|truta|salmao|carpa|bagre|enguia|perca|tilapia|polvo|lula|lagosta|caranguejo|camarao|ostra|marisco|mexilhao|berbigao|caracol|caramujo|lesma|areinha|madeirao|peixe|cioba|esqualio|halibute|alocine|raia|arraia|gobi)/.test(n)&&g!=="cooking"&&g!=="crafting"){
  const type=/baiacu/.test(n)?"puffer":/caranguejo|lagosta|lagostim|camarao/.test(n)?"crab":/ostra|marisco|concha|mexilhao|berbigao/.test(n)?"shell":/lula|polvo/.test(n)?"squid":/alga/.test(n)?"leaves":/geleia/.test(n)?"orb":/enguia|ofis/.test(n)?"eel":/caramujo|caracol|lesma/.test(n)?"snail":"fish";
  const key=type==="crab"?"coral":type==="puffer"?"gold":type==="shell"?"coral":type==="snail"?"brown":/lava|carmim|vermelh|leao/.test(n)?"red":/gelo|arco-iris|azul|fantasma/.test(n)?"blue":/nulo|meia-noite|mutante/.test(n)?"purple":tint(id,["teal","blue","green","gray","gold","coral"]);
  return [type,key];
 }
 if(g==="cooking"){
  const f=foodRules.find(r=>r[2].test(n));return f?[f[0],f[1]]:["plate",tint(id,["green","orange","gold","brown"])];
 }
 if(g==="crafting"){
  const patterns=[["bee","brown",/apiario/],["kiln","gray",/fornalha|alto-forno|carvoaria|miniforja/],["smoker","brown",/defumador|desidratador/],["press","gray",/prensa|gerador de oleo/],["loom","brown",/tear/],["incubator","gray",/incubador/],["crystalMachine","purple",/cristalario/],["bin","brown",/cesto de minhocas/],["round","dark",/bombinha|megabomba|^bomba$/],["leaves","green",/muda de grama/],["bar","gray",/transmutar/],["pot","brown",/cozinha portatil/],["bread","gold",/lanchinho/],["creature","brown",/file de inseto/],["fence","brown",/cerca|portao/],["floor","brown",/piso|caminho/],["bag","green",/sementes|fertilizante|solo/],["ring","gold",/anel/],["hook","gray",/anzol|boia|isca|covo|ima/],["chest","brown",/bau/],["sign","brown",/placa/],["sprinkler","gray",/aspersor/],["lamp","gold",/tocha|braseiro|fogueira|poste de luz/],["totem","brown",/totem|obelisco|estatua/],["scarecrow","brown",/espantalho/],["pot","brown",/vaso/],["jar","brown",/barril|jarra/],["machine","gray",/maquina|prensa|forno|fornalha|incubador|cristalario|carvoaria|moedor|gerador|esmagador|desidratador|tear|apiario/],["tool","gray",/bigorna|funil|escadaria|torneirinha|painel|computador|jukebox|bloco|para-raios/]];
  const f=patterns.find(r=>r[2].test(n));if(f)return [f[0],/iridio|cristal/.test(n)?"purple":/pedra|ferro/.test(n)?"gray":/ouro|dourado/.test(n)?"gold":f[1]];
 }
 const match=itemRules.find(r=>r[2].test(n));if(match)return [match[0],match[1]];
 const f=foodRules.find(r=>r[2].test(n));if(f&&/bolo|torta|prato|salada|sopa|pudim|pao|pizza|taco|espaguete|biscoito|cafe|refogado|coquetel/.test(n))return [f[0],f[1]];
 return [g==="crafting"?"machine":/artefato|reliquia|fossil|mascara|estatua/.test(n)?"totem":/mineral|fragmento|pedra/.test(n)?"gem":"parcel",tint(id,["brown","teal","purple","gray","gold"])];
}
function paintItem(name,group){
 const r=raster(32),{pix,put,rect,ell,box,pg,line,flat,shape,ink}=r;
 const [kind,key]=choose(name,group),n=hash(norm(name));
 const S=(points,k=key)=>shape(pg(points),k), E=(x,y,rx,ry,k=key)=>shape(ell(x,y,rx,ry),k), B=(x,y,w,h,k=key)=>shape(box(x,y,w,h),k);
 const dot=(x,y,c)=>rect(x,y,2,2,c), leaf=(x,y,flip=false)=>S(flip?[[x,y],[x-7,y-5],[x-10,y-2],[x-5,y+3]]:[[x,y],[x+4,y-7],[x+11,y-7],[x+7,y-2]],"green");
 const stem=(x=16,y=8)=>{line(x,y,x+1,y-5,2,"#665338");leaf(x+1,y-3)};
 const bowl=(k=key)=>{E(16,16,13,7,"cream");E(16,15,11,5,k);S([[4,16],[28,16],[25,25],[20,28],[11,28],[7,24]],"cream");rect(11,25,10,1,"#bc9c80")};
 const plate=()=>{E(16,20,14,9,"cream");E(16,19,11,6,"gray")};
 const speck=(x,y,c)=>{for(let i=0;i<3;i++)put(x+i,y+(i%2),c)};
 
 switch(kind){
 case "apple": stem();S([[7,8],[12,7],[16,9],[21,7],[26,10],[28,17],[24,25],[19,28],[15,26],[10,28],[5,23],[3,16]],key);dot(8,13,P[key][2]);break;
 case "tomato": E(16,18,12,10,key);stem(16,9);S([[8,9],[14,11],[16,7],[19,11],[25,9],[19,15],[13,14]],"green");break;
 case "citrus": E(16,17,11,11,key);stem(16,7);speck(9,14,P[key][0]);speck(20,20,P[key][0]);break;
 case "pomegranate": E(16,18,11,10,key);S([[11,7],[12,3],[16,6],[21,3],[22,9]],key);break;
 case "pear": stem(16,6);S([[13,7],[19,7],[21,12],[26,19],[26,24],[21,28],[10,28],[5,24],[5,19],[10,12]],key);break;
 case "berry": S([[5,11],[10,7],[21,7],[27,12],[24,20],[17,29],[13,29],[7,22]],key);S([[8,7],[13,9],[16,3],[18,9],[24,7],[21,13],[13,13]],"green");for(const [x,y] of [[11,15],[20,15],[15,18],[10,20],[19,22],[15,25]])put(x,y,"#f8daaa");break;
 case "cluster": stem(15,5);for(const [x,y] of [[10,11],[17,10],[23,12],[9,18],[16,17],[23,19],[13,24],[19,25]])E(x,y,5,5,key);break;
 case "cherry": line(10,16,17,4,2,"#608251");line(23,17,17,4,2,"#608251");leaf(17,5);E(9,22,7,7,key);E(23,23,7,7,key);break;
 case "banana": S([[4,6],[8,5],[13,13],[23,16],[29,12],[30,17],[26,24],[18,28],[10,26],[5,20],[3,12]],"gold");line(5,8,10,18,1,"#fff2ad");line(11,22,19,24,1,"#fff2ad");B(3,4,5,5,"brown");break;
 case "mango": stem(19,5);S([[8,6],[17,4],[24,6],[28,12],[25,21],[18,27],[10,28],[4,22],[3,16]],key);flat(ell(23,10,4,4),"#e96d5c");break;
 case "coconut": E(16,18,12,11,"brown");E(19,12,8,5,"cream");E(19,12,5,3,"brown");for(let i=0;i<4;i++)line(8+i*4,20,11+i*3,24,1,"#80543d");break;
 case "pineapple": leaf(15,11);leaf(16,10,true);S([[14,12],[12,3],[17,1],[20,11]],"green");E(16,20,10,11,"gold");for(let i=0;i<4;i++){line(7,15+i*4,24,23+i*3,1,"#b18b43");line(23,15+i*3,9,24+i*3,1,"#b18b43")}break;
 case "starfruit": S([[16,2],[20,11],[30,12],[23,19],[25,29],[16,24],[7,29],[9,19],[2,12],[12,11]],key);line(16,7,16,22,1,"#ffedb1");break;
 case "cactus": E(16,18,9,12,key);S([[12,7],[13,2],[18,4],[20,7]],"green");for(const [x,y] of [[12,12],[22,14],[9,20],[17,23]])line(x,y,x+2,y-2,1,"#f5c9b3");break;
 case "melon": E(16,18,13,11,key);stem(17,8);for(let x=7;x<28;x+=6)line(x,11,x-2,25,2,"#538653");break;
 case "pumpkin": stem(16,8);E(16,20,13,10,key);E(9,19,6,9,key);E(23,19,6,9,key);E(16,19,7,11,key);break;
 case "carrot": case "root": leaf(12,10,true);leaf(15,8);leaf(17,9);S([[8,10],[17,6],[24,12],[24,17],[13,25],[6,30],[7,20]],key);line(10,15,14,16,1,P[key][0]);line(13,22,16,23,1,P[key][0]);break;
 case "tuber": S([[5,12],[12,7],[21,8],[27,14],[26,23],[20,28],[8,25],[3,19]],key);for(const [x,y] of [[10,12],[20,15],[13,22],[24,20]])dot(x,y,P[key][0]);break;
 case "leek": for(let i=0;i<3;i++)S([[11+i*3,20],[5+i*7,3],[9+i*6,1],[16+i*2,16]],"green");S([[10,17],[21,17],[20,27],[14,30],[10,25]],"cream");break;
 case "bulb": line(16,10,18,3,3,"#72925d");E(16,20,10,10,key);line(15,11,15,26,1,"#b69c7c");line(10,14,10,24,1,"#b69c7c");break;
 case "corn": E(16,15,8,13,key);for(let y=7;y<24;y+=4)for(let x=11;x<22;x+=4)dot(x,y,"#b7903e");S([[6,12],[13,20],[15,29],[8,24]],"green");S([[26,11],[20,18],[16,30],[24,25]],"green");break;
 case "pepper": stem(18,8);S([[12,9],[22,7],[26,12],[25,18],[19,24],[9,28],[3,27],[10,21],[12,16]],key);line(15,12,15,18,1,P[key][2]);break;
 case "eggplant": S([[10,9],[20,6],[26,12],[28,21],[23,27],[13,28],[6,23],[5,16]],key);S([[10,9],[12,4],[17,6],[22,3],[25,10],[19,13],[15,11]],"green");break;
 case "broccoli": B(12,15,8,14,"green");for(const [x,y] of [[7,13],[14,7],[21,8],[25,14],[17,15]])E(x,y,6,6,key);break;
 case "cabbage": E(16,17,12,12,key);E(16,16,8,10,key);line(16,8,16,26,1,P[key][0]);line(16,20,9,15,1,P[key][0]);line(16,17,22,12,1,P[key][0]);break;
 case "bean": S([[6,5],[14,4],[19,9],[23,16],[27,24],[24,29],[18,25],[12,18],[6,12]],key);for(let i=0;i<4;i++)E(10+i*4,10+i*4,3,3,key);break;
 case "leaves": for(let i=0;i<4;i++){line(16,28,8+i*5,5+i%2*3,2,"#50764b");leaf(11+i*3,13+i*3,i%2===0)}break;
 case "grain": for(const x of [9,16,23]){line(x,28,x,5,2,"#8f7f47");for(let y=6;y<18;y+=4){E(x-2,y,3,4,key);E(x+2,y+2,3,4,key)}}break;
 case "mushroom": S([[12,16],[20,16],[21,27],[18,30],[12,28]],"cream");S([[3,16],[5,9],[11,4],[21,4],[27,9],[29,16],[25,20],[7,20]],key);if(key==="red")for(const [x,y] of [[8,12],[15,7],[22,12]])dot(x,y,"#fff0d0");line(8,19,24,19,1,P[key][0]);break;
 case "flower": line(16,29,16,12,2,"#557c4c");leaf(16,24,true);leaf(16,20);for(let i=0;i<7;i++){const a=i*Math.PI*2/7;E(Math.round(16+6*Math.cos(a)),Math.round(10+6*Math.sin(a)),5,5,key)}E(16,10,4,4,key==="gold"?"brown":"gold");break;
 case "nut": E(12,19,7,10,key);E(22,17,6,9,key);line(11,13,12,25,1,P[key][0]);line(21,12,22,23,1,P[key][0]);break;
 case "holly": leaf(16,17);leaf(16,17,true);leaf(20,20);E(13,19,5,5,"red");E(20,18,5,5,"red");E(17,24,5,5,"red");break;
 case "egg": S([[16,3],[21,6],[26,14],[27,21],[24,27],[20,29],[11,29],[6,25],[4,20],[6,13],[11,5]],key);dot(10,13,P[key][2]);break;
 case "milk": B(11,3,10,5,"gray");S([[11,8],[21,8],[25,13],[25,28],[7,28],[7,13]],"cream");B(9,17,14,7,"blue");rect(13,19,6,2,"#f1ead9");break;
 case "cheese": S([[3,13],[19,5],[29,13],[29,24],[3,27]],"gold");S([[3,13],[19,5],[29,13],[15,18]],"cream");for(const [x,y] of [[8,21],[19,21],[25,17]])E(x,y,2,2,"brown");break;
 case "yarn": E(16,17,12,10,key);for(let i=0;i<5;i++)line(6+i*3,12,12+i*3,24,1,P[key][0]);line(22,23,29,28,2,P[key][1]);break;
 case "feather": S([[7,27],[8,13],[18,4],[28,3],[26,14],[18,25]],key);line(6,30,23,7,1,"#eee0c4");for(let y=9;y<23;y+=4)line(22-(y-9)/2,y,12,y+6,1,P[key][0]);break;
 case "jar": B(7,8,18,21,key);B(6,4,20,6,"brown");B(9,15,14,7,"cream");rect(11,17,9,1,P[key][0]);rect(9,11,2,4,P[key][2]);break;
 case "bottle": B(12,2,8,4,"brown");S([[12,6],[20,6],[20,10],[24,14],[24,29],[8,29],[8,14],[12,10]],key);B(10,19,12,7,"cream");dot(11,13,P[key][2]);break;
 case "gem": S([[6,8],[12,3],[21,3],[28,10],[27,20],[17,30],[5,20],[3,11]],key);S([[12,4],[20,4],[24,12],[16,27],[9,12]],key);line(5,11,27,11,1,P[key][2]);line(16,12,16,26,1,P[key][0]);break;
 case "pearl": E(16,16,12,12,key);E(11,11,4,4,"cream");break;
 case "bar": S([[3,13],[10,6],[28,6],[30,12],[24,25],[3,25]],key);S([[4,13],[11,7],[28,7],[21,14]],key);line(5,15,22,15,1,P[key][2]);break;
 case "rock": S([[3,17],[8,7],[17,4],[25,9],[29,17],[26,25],[12,29],[4,24]],key);S([[8,8],[18,5],[24,10],[14,15]],key);for(const [x,y] of [[9,18],[21,19],[17,25]])dot(x,y,P[key][2]);break;
 case "wood": S([[4,11],[23,6],[29,10],[29,23],[10,28],[3,23]],key);E(8,20,6,8,"cream");E(8,20,3,5,"brown");line(12,13,26,9,1,"#80553d");line(13,23,26,19,1,"#80553d");break;
 case "shell": S([[16,28],[4,20],[3,12],[9,5],[22,5],[29,12],[28,21]],key);for(const x of [8,14,20,26])line(16,26,x,9,1,P[key][0]);break;
 case "urchin": for(let i=0;i<12;i++){const a=i*Math.PI/6;line(16,16,16+13*Math.cos(a),16+13*Math.sin(a),2,P[key][0])}E(16,16,9,9,key);dot(12,12,P[key][2]);break;
 case "bone": line(9,24,23,8,6,"#b9a18a");for(const [x,y] of [[6,23],[10,27],[21,5],[26,9]])E(x,y,4,4,key);break;
 case "wing": S([[3,6],[13,10],[17,6],[28,3],[27,24],[20,20],[16,27],[11,20],[5,24]],key);line(4,7,16,26,1,P[key][2]);line(27,5,16,26,1,P[key][2]);break;
 case "orb": E(16,17,12,11,key);E(11,12,4,4,key);dot(9,10,P[key][2]);break;
 case "battery": B(12,2,8,4,"gray");B(7,6,18,24,key);B(9,11,14,14,"cream");rect(14,13,3,9,"#68866b");rect(11,16,9,3,"#68866b");break;
 case "book": S([[5,6],[24,3],[28,7],[28,25],[8,29],[4,25]],key);S([[8,24],[27,20],[27,25],[8,29]],"cream");B(10,9,12,10,"gold");rect(13,12,6,1,"#9c7545");break;
 case "coin": E(16,16,12,12,key);E(16,16,8,8,key);rect(15,10,2,12,P[key][0]);rect(12,14,8,2,P[key][0]);break;
 case "star": S([[16,2],[20,11],[30,12],[23,19],[25,29],[16,23],[7,29],[9,19],[2,12],[12,11]],key);line(15,6,13,13,2,P[key][2]);break;
 case "eel": {S([[2,16],[5,10],[12,10],[18,17],[23,19],[28,14],[30,8],[31,15],[29,23],[24,26],[17,24],[11,17],[6,17],[3,20]],key);E(5,15,4,4,key);put(4,13,ink);line(8,12,13,14,1,P[key][2]);break}
 case "fish": case "puffer":{
 const wide=kind==="puffer"?10:/linguado|halibute/.test(norm(name))?4:6+(n%3);
 S([[21,14],[30,7],[29,16],[30,25],[21,20]],key);
 if(kind==="puffer")for(let i=0;i<9;i++){const a=i*Math.PI*2/9;line(13,17,13+12*Math.cos(a),17+12*Math.sin(a),1,P[key][0])}
 E(13,17,11,wide,key);if(kind!=="puffer")S([[11,17-wide],[16,6+(n%3)],[21,17-wide]],key);
 S([[12,18],[18,19],[16,24]],key);E(6,15,3,3,"cream");put(5,15,ink);line(8,21,19,21,1,P[key][2]);if(kind==="puffer"){for(const [x,y] of [[10,11],[16,10],[20,15],[10,21],[17,23]])dot(x,y,P[key][0])}else if(/bagre/.test(norm(name))){line(4,19,1,23,1,ink);line(5,19,2,27,1,ink)}else if(n%2)for(let x=12;x<22;x+=4)line(x,14,x-2,19,1,P[key][0]);break}
 case "crab": for(const x of [6,24]){line(x,16,x-3,22,2,P[key][0]);line(x,19,x+2,27,2,P[key][0]);E(x,10,5,5,key);flat(ell(x,7,2,3),null)}E(16,19,10,8,key);E(12,14,2,3,"cream");E(20,14,2,3,"cream");put(12,13,ink);put(20,13,ink);break;
 case "squid": S([[16,2],[25,14],[22,21],[10,21],[7,14]],key);for(let x=9;x<=23;x+=4)line(x,20,x+(x%2?3:-3),29,2,P[key][0]);E(12,15,3,3,"cream");E(20,15,3,3,"cream");put(12,15,ink);put(20,15,ink);break;
 case "snail": S([[3,22],[24,22],[28,17],[30,20],[29,27],[5,28]],"cream");E(13,17,10,10,key);E(13,17,6,6,key);E(13,17,2,2,key);line(27,21,25,14,1,ink);line(29,21,30,14,1,ink);break;
 case "ring": E(16,19,11,11,key);flat(ell(16,19,6,7),null);S([[10,7],[16,2],[22,7],[19,13],[13,13]],tint(n,["blue","purple","red","green"]));break;
 case "hook": line(17,3,17,21,3,"#777682");line(17,21,12,27,3,"#777682");line(12,27,6,22,3,"#777682");line(6,22,8,17,3,"#777682");E(17,4,4,4,"gray");flat(ell(17,4,1,1),null);break;
 case "fence": B(5,5,5,24,key);B(22,5,5,24,key);B(3,10,26,5,key);B(3,20,26,5,key);break;
 case "floor": S([[4,12],[19,4],[29,11],[15,21]],key);S([[4,12],[15,21],[15,27],[4,18]],key);S([[15,21],[29,11],[29,17],[15,27]],key);line(10,9,21,17,1,P[key][0]);break;
 case "bag": S([[11,4],[21,4],[19,10],[26,16],[27,28],[5,28],[6,16],[13,10]],key);line(10,10,22,10,3,"#88744e");B(11,17,10,7,"cream");leaf(15,21);break;
 case "sprinkler": B(12,13,8,16,key);B(5,10,22,6,key);B(4,7,5,6,key);B(23,7,5,6,key);for(let i=0;i<3;i++){dot(2+i*2,4+i*2,"#78b5cf");dot(28-i*2,4+i*2,"#78b5cf")}break;
 case "chest": B(3,12,26,16,key);S([[3,12],[6,5],[26,5],[29,12]],key);B(13,13,6,6,"gold");line(4,20,28,20,1,P[key][0]);break;
 case "sign": B(14,15,4,15,key);B(3,5,26,15,key);line(8,10,24,10,2,P[key][2]);line(8,14,20,14,1,P[key][0]);break;
 case "lamp": B(11,18,10,12,"brown");B(8,14,16,7,"gray");S([[8,14],[11,7],[16,2],[17,8],[21,6],[25,14],[20,18],[12,18]],"orange");S([[13,15],[16,8],[20,15]],"gold");break;
 case "bee": B(5,11,22,18,"brown");B(4,10,24,3,"gold");B(7,7,18,4,"gold");B(3,4,26,4,"brown");rect(11,23,10,2,"#493537");rect(8,15,16,1,"#e3c38a");break;
 case "kiln": S([[7,28],[5,18],[7,10],[12,5],[21,5],[26,11],[28,19],[26,28]],key);E(16,20,7,7,"dark");S([[11,23],[12,18],[16,14],[18,19],[21,17],[22,24]],"orange");rect(7,26,19,2,P[key][0]);break;
 case "smoker": B(6,7,20,22,key);B(13,2,6,6,"gray");B(9,12,14,12,"dark");for(let i=0;i<3;i++)line(10,15+i*3,22,15+i*3,1,"#c8b49b");B(21,17,4,3,"gold");break;
 case "press": B(5,5,22,4,key);B(6,9,4,19,key);B(22,9,4,19,key);B(4,25,24,4,key);B(14,3,4,14,"brown");B(11,16,10,5,"gold");B(10,22,12,3,"cream");break;
 case "loom": B(4,4,24,4,key);B(5,8,4,21,key);B(23,8,4,21,key);B(9,11,14,14,"cream");for(let x=10;x<23;x+=3)line(x,13,x,23,1,"#b68680");B(4,27,24,3,key);break;
 case "incubator": S([[5,27],[5,14],[9,6],[23,6],[27,14],[27,27]],key);E(16,17,8,10,"blue");E(16,19,5,6,"cream");B(7,26,18,4,key);break;
 case "crystalMachine": B(5,20,22,10,"gray");S([[8,20],[10,7],[17,2],[24,8],[25,20]],key);S([[16,4],[21,10],[17,20],[12,10]],key);rect(12,24,8,2,"#b8ced7");break;
 case "bin": S([[5,9],[27,9],[24,29],[8,29]],key);B(3,6,26,4,"brown");B(10,14,12,7,"cream");line(12,19,20,15,2,"#a66b62");break;
 case "round": E(16,19,11,11,key);B(13,5,6,5,"brown");line(16,5,22,2,1,"#a28b5c");dot(23,2,"#d7a268");break;
 case "scroll": S([[6,5],[24,5],[25,9],[23,25],[7,27],[5,23]],key);B(3,5,24,4,"brown");B(5,25,24,4,"brown");for(let i=0;i<4;i++)rect(10,12+i*3,12-i,1,"#907259");break;
 case "doll": E(16,9,7,7,"cream");B(12,15,8,10,key);line(12,17,6,22,4,P[key][1]);line(20,17,26,22,4,P[key][1]);line(13,23,11,30,4,P.brown[1]);line(19,23,21,30,4,P.brown[1]);put(13,9,ink);put(19,9,ink);break;
 case "machine": B(5,10,22,18,key);B(8,4,16,8,key);B(9,14,14,8,"dark");B(12,16,8,4,tint(n,["gold","teal","coral","purple"]));rect(8,24,4,2,P[key][2]);rect(21,24,3,2,P[key][2]);break;
 case "totem": B(7,24,18,5,key);S([[11,24],[9,11],[16,2],[23,11],[21,24]],key);B(12,13,8,6,"gold");rect(14,15,4,2,P[key][0]);break;
 case "clock": B(7,4,18,26,key);E(16,13,8,8,"cream");line(16,13,16,8,1,ink);line(16,13,20,15,1,ink);E(16,24,3,4,"gold");break;
 case "scarecrow": B(14,8,4,22,"brown");line(4,17,28,17,4,P.brown[1]);S([[8,17],[23,17],[21,27],[10,27]],"blue");E(16,10,6,6,"cream");B(5,5,22,4,"brown");B(10,1,12,6,"brown");put(14,11,ink);put(19,11,ink);break;
 case "pot": S([[6,17],[26,17],[23,29],[9,29]],key);B(4,13,24,6,key);line(16,15,16,3,2,"#527a4e");leaf(16,10,true);leaf(16,6);break;
 case "tool": line(6,26,23,9,5,"#9a704a");S([[16,4],[22,2],[30,10],[27,15],[22,12],[17,15],[13,10]],key);break;
 case "cake": S([[5,11],[24,7],[28,12],[28,25],[5,25]],key);B(5,17,23,4,"cream");S([[5,11],[24,7],[28,12],[15,15]],"cream");E(18,8,3,3,"red");break;
 case "pie": E(16,20,13,8,"brown");E(16,16,12,8,key);for(let i=0;i<4;i++){line(7+i*5,11,9+i*5,22,1,"#f2cf86");line(7,12+i*3,25,12+i*3,1,"#f2cf86")}break;
 case "pizza": S([[2,7],[25,4],[30,12],[13,29]],"brown");S([[5,8],[25,7],[27,12],[13,25]],"gold");for(const [x,y] of [[13,13],[22,10],[16,20]])E(x,y,3,3,"red");break;
 case "pancake": for(let i=0;i<3;i++)E(16,22-i*4,12,6,"gold");B(13,9,7,4,"cream");line(19,15,23,19,2,"#946038");break;
 case "cookie": E(16,16,12,12,key);for(const [x,y] of [[10,10],[19,8],[22,17],[10,21],[17,24]])E(x,y,2,2,"black");break;
 case "bread": S([[3,17],[6,10],[12,6],[24,7],[29,13],[29,23],[24,27],[8,27],[3,23]],key);for(let i=0;i<3;i++)line(10+i*6,9,7+i*6,17,2,"#fae1a4");break;
 case "salad": plate();for(let i=0;i<8;i++)E(7+(i*5)%20,14+(i*7)%9,4,4,"green");for(const [x,y] of [[10,15],[21,18],[15,22]])E(x,y,3,3,"red");break;
 case "eggplate": plate();E(15,18,10,6,"cream");E(15,18,5,5,"gold");break;
 case "pasta": plate();E(16,18,9,6,"gold");for(let i=0;i<5;i++)line(8,15+i*2,23,19-i,1,"#b58a42");E(16,15,7,3,"red");break;
 case "sushi": for(const [x,y] of [[10,12],[22,13],[15,23]]){E(x,y,7,6,"dark");E(x,y-1,5,4,"cream");E(x,y-1,2,2,"coral")}break;
 case "burger": E(16,11,12,7,"gold");B(5,15,22,4,"green");B(5,18,22,4,"brown");E(16,24,12,5,"gold");for(const x of [10,15,21])put(x,9,"#ffedc3");break;
 case "taco": S([[3,20],[6,11],[13,5],[22,6],[29,14],[29,23],[10,27]],key);S([[5,14],[12,8],[20,8],[27,16],[21,18],[9,20]],"green");dot(13,11,"#ba4a42");dot(22,14,"#ba4a42");break;
 case "cup": B(5,9,19,18,"cream");E(15,9,10,5,key);E(26,16,4,6,"cream");flat(ell(26,16,2,3),null);break;
 case "icecream": S([[9,15],[23,15],[17,30],[14,30]],"brown");E(16,10,9,8,key);break;
 case "dessert": bowl(key);E(16,12,8,5,key);E(16,9,2,2,"red");break;
 case "soup": bowl(key);for(const [x,y] of [[10,15],[17,13],[21,16]])dot(x,y,"#f5d187");break;
 case "plate": plate();E(16,17,10,5,key);E(9,20,4,3,"green");dot(20,15,P[key][2]);break;
 case "creature": E(16,19,12,10,key);S([[6,13],[5,3],[12,9]],key);S([[20,9],[27,3],[26,13]],key);E(11,17,3,3,"cream");E(21,17,3,3,"cream");put(11,17,ink);put(21,17,ink);rect(14,23,4,1,ink);break;
 default: S([[5,9],[16,4],[27,9],[27,24],[16,29],[5,24]],key);S([[5,9],[16,4],[27,9],[16,15]],"cream");line(16,16,16,27,1,P[key][0]);B(12,17,8,6,"gold");break;
 }
 return {pixels:pix,size:32,kind};
}
// Os rostos são personagens genéricos originais para o diário; não são retratos
// dos habitantes do jogo. A cor e o emblema criam identidade visual por cartão.
const roleItems={Abigail:"Livro",Alex:"Ovo",Elliott:"Livro",Emily:"Lã",Haley:"Câmera",Harvey:"Elixir da Vida",Leah:"Madeira",Maru:"Conjunto de Pilhas",Penny:"Livro",Sam:"Bloco de Flauta",Sebastian:"Computador",Shane:"Ovo de Pata",Caroline:"Chá Verde",Clint:"Barra de Ferro",Demetrius:"Broto de Samambaia",Dwarf:"Geodo",Evelyn:"Narciso",George:"Livro",Gus:"Sopa de Vagens",Jas:"Rosa-de-fada",Jodi:"Pão",Kent:"Livro",Krobus:"Essência Nula",Leo:"Pena de Pato",Lewis:"Moeda",Linus:"Cogumelo Comum",Marnie:"Leite",Pam:"Chirívia",Pierre:"Baú",Robin:"Madeira",Sandy:"Fruto do Cacto",Vincent:"Uva",Willy:"Peixe-sol",Wizard:"Fragmento Prismático"};
function portraitPixels(id){
 const n=hash(id),r=raster(48),{pix,rect,flat,shape,pg,ell,box,line,put,ink}=r;
 const bg=["#8ba99a","#c9aa85","#9babc7","#b4b18d","#c99eae","#b2c4a2"][n%6];
 const skinSets=[["#80543e","#c58f6e","#e4b89a"],["#9a6853","#d7ac8c","#f4d5b0"],["#644638","#a8795d","#d9a78a"],["#b18b6b","#ebcba7","#ffebd0"],["#553b33","#89624b","#b78d6d"]];
 const hairSets=[["#302b35","#51404a","#7e646a"],["#4b382f","#866049","#b49270"],["#5b4a3f","#ab8960","#d4b17b"],["#51454f","#88808d","#b5a8b2"],["#2e4648","#49645c","#719187"],["#563c39","#a16c52","#cb9f77"]];
 const hair=hairSets[(n>>>4)%hairSets.length],skin=skinSets[(n>>>7)%skinSets.length],coat=P[tint(n>>>12,["blue","teal","purple","green","coral","gold","brown"])];
 rect(0,0,48,48,bg);for(let y=3;y<48;y+=8)for(let x=3+(y%3);x<48;x+=8)rect(x,y,1,1,"#f3e6c6");rect(0,38,48,10,"#806e59");
 // Independently designed bust, with framed paper background and hand-placed details.
 const variant=(n>>>16)%5,shoulder=(n>>>11)%3;
 const poly=(pts,c)=>flat(pg(pts),c);
 poly([[3,47],[5,39],[14,35],[20,32],[29,32],[36,36],[44,39],[46,47]],ink);
 poly([[5,47],[7,40],[15,36],[20,35],[28,35],[36,37],[42,40],[44,47]],coat[1]);
 poly([[7,42],[15,38],[17,47],[5,47]],coat[2]);poly([[32,37],[42,40],[44,47],[35,47]],coat[0]);
 if(shoulder===0){line(13,38,18,47,2,coat[0]);line(35,38,30,47,2,coat[0])}
 if(shoulder===1){rect(8,42,9,2,coat[2]);rect(30,42,10,2,coat[2])}
 rect(19,28,10,10,ink);rect(20,29,8,7,skin[0]);rect(21,29,6,6,skin[1]);
 // Hair silhouette variants intentionally do not follow official character designs.
 const styles=[
 [[10,19],[8,13],[12,7],[18,4],[27,4],[35,9],[38,18],[36,31],[28,35],[12,33]],
 [[10,16],[9,9],[15,4],[23,2],[30,5],[36,11],[37,20],[34,30],[12,30]],
 [[9,18],[7,12],[10,7],[16,4],[23,5],[28,3],[35,7],[39,13],[37,22],[35,33],[10,32]],
 [[12,15],[11,7],[18,4],[30,5],[35,10],[36,24],[32,30],[13,31]],
 [[9,19],[8,11],[12,6],[22,3],[31,6],[37,12],[38,22],[34,32],[12,33]]
 ];
 poly(styles[variant],ink);
 flat(ell(24,18,14,14),hair[0]);flat(ell(23,14,12,10),hair[1]);
 // ears, head, cheeks, chin and tiny highlights.
 flat(ell(11,23,4,5),ink);flat(ell(36,23,4,5),ink);flat(ell(11,23,3,4),skin[0]);flat(ell(36,23,3,4),skin[1]);
 poly([[14,11],[32,11],[35,17],[35,27],[31,32],[25,35],[20,35],[14,31],[12,26],[12,17]],ink);
 poly([[15,12],[31,12],[34,18],[34,27],[30,31],[24,34],[20,34],[15,30],[13,26],[13,18]],skin[1]);
 poly([[15,17],[17,13],[29,13],[31,16],[29,21],[27,27],[22,31],[17,29],[14,24]],skin[2]);
 poly([[32,17],[34,21],[34,27],[30,31],[25,34],[23,33],[29,28]],skin[0]);
 if(variant===0){poly([[10,17],[13,7],[21,6],[30,6],[35,12],[33,18],[27,14],[20,17],[14,21]],hair[1]);rect(14,8,7,2,hair[2]);}
 if(variant===1){poly([[11,14],[13,7],[24,4],[33,8],[35,15],[32,19],[29,12],[23,15],[17,12],[13,19]],hair[1]);rect(20,7,9,2,hair[2]);}
 if(variant===2){poly([[9,17],[12,7],[21,5],[30,6],[36,11],[36,22],[31,17],[28,12],[22,15],[17,14],[14,22]],hair[1]);rect(12,29,4,6,hair[0]);rect(32,28,4,8,hair[0]);}
 if(variant===3){poly([[12,14],[13,8],[20,5],[30,7],[35,13],[32,18],[28,13],[22,12],[17,16],[14,20]],hair[1]);rect(17,8,11,2,hair[2]);}
 if(variant===4){poly([[10,19],[10,11],[18,5],[28,5],[34,10],[36,18],[32,22],[29,12],[23,13],[17,18],[12,23]],hair[1]);rect(11,25,5,9,hair[0]);rect(33,23,4,10,hair[0]);}
 // expressive, readable eyes; no likeness is claimed.
 rect(16,20,5,2,hair[0]);rect(27,20,5,2,hair[0]);rect(17,23,3,3,ink);rect(28,23,3,3,ink);put(17,23,"#fff2d8");put(28,23,"#fff2d8");
 rect(23,25,2,2,skin[0]);rect(21,30,6,1,"#95554f");put(21,29,"#b57769");put(26,29,"#b57769");
 if(n%4===0){rect(14,22,8,1,"#554954");rect(14,26,8,1,"#554954");rect(14,22,1,5,"#554954");rect(21,22,1,5,"#554954");rect(26,22,8,1,"#554954");rect(26,26,8,1,"#554954");rect(26,22,1,5,"#554954");rect(33,22,1,5,"#554954");line(22,23,26,23,1,"#554954")}
 if(n%7===1){rect(10,11,29,3,coat[0]);poly([[14,11],[16,3],[32,3],[35,11]],coat[1]);rect(16,8,17,2,coat[2])}
 if(n%7===2){rect(15,13,18,2,coat[2]);rect(31,13,4,4,coat[0])}
 if(n%7===3){rect(10,27,2,3,"#e7bc62");rect(36,27,2,3,"#e7bc62")}
 if(shoulder===2){poly([[18,36],[23,40],[17,43],[15,38]],"#edddba");poly([[30,36],[25,40],[31,43],[33,38]],"#edddba")}
 // occupation-associated original tiny pictogram, legible even without a face.
 const icon=paintItem(roleItems[id]||"Livro","");if(id==="Krobus"){rect(0,0,48,48,"#58556f");for(let i=0;i<11;i++)rect(3+(i*17)%42,3+(i*11)%42,1,1,"#ebe1af");flat(ell(24,22,12,12),"#e8cf98");flat(ell(29,18,10,12),"#58556f");rect(0,39,48,9,"#695c6e")}rect(32,32,15,15,"#674c3b");rect(33,33,13,13,"#f6e0ad");
 for(let y=0;y<12;y++)for(let x=0;x<12;x++){const c=icon.pixels[Math.floor(y*32/12)*32+Math.floor(x*32/12)];if(c)put(34+x,34+y,c)}
 return {pixels:pix,size:48};
}
const cache=new Map();
function canvasFrom(key,make){
 let data=cache.get(key);if(!data){data=make();if(cache.size>1800)cache.clear();cache.set(key,data)}
 const c=document.createElement("canvas");c.width=c.height=data.size;c.setAttribute("aria-hidden","true");
 const ctx=c.getContext("2d");if(ctx){for(let y=0;y<data.size;y++)for(let x=0;x<data.size;x++){const v=data.pixels[y*data.size+x];if(v){ctx.fillStyle=v;ctx.fillRect(x,y,1,1)}}}
 return c;
}
export const pixelItem=(name,group="")=>canvasFrom("i|"+group+"|"+name,()=>paintItem(name,group));
export const genericPortrait=id=>canvasFrom("p|"+id,()=>portraitPixels(id));
export const renderItemPixels=paintItem;
export const renderPortraitPixels=portraitPixels;
