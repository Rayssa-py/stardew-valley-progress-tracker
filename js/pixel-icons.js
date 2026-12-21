// Desenhos originais de objetos genéricos, sem traçar ou reproduzir sprites do jogo.
// Renderização local em Canvas; nomes e cores variam sem carregar recursos da Wiki.
import {itemIcon} from "./miniaturas.js?v=7";
const hash=s=>[...s].reduce((n,c)=>(Math.imul(n,31)+c.codePointAt(0))>>>0,2166136261);
const colors={
 "🍎":["#b83d45","#ee7770"],"🍒":["#a82f50","#ef7992"],"🍓":["#bc3949","#f98074"],"🍊":["#d77727","#ffb95c"],"🍑":["#ed8d66","#ffd3a2"],"🍅":["#c74836","#f48d66"],"🍌":["#dbad35","#fff097"],"🍈":["#86a44c","#c6dc82"],"🥭":["#dc9045","#f7c76f"],"🫐":["#534f99","#9ca6de"],"🍇":["#664490","#b489ce"],"🥕":["#d87935","#ffba65"],"🥔":["#a37e48","#dfc398"],"🌶️":["#b73335","#f76b56"],"🍆":["#674383","#aa83bd"],"🌽":["#cfaa35","#ffe083"],"🥦":["#3b7940","#77b56b"],"🌷":["#ba4a75","#ef9eb1"],"🌻":["#c69c28","#f9db70"],"🌼":["#e5b14a","#fff1bd"],"🍄":["#a85648","#ebac8a"],"🥚":["#d4b895","#fff1da"],"🥛":["#9bb4bc","#eaf3ee"],"🧀":["#dca640","#ffe294"],"🐟":["#4d8293","#a3d6d5"],"🐡":["#b79c5c","#efcf83"],"🦀":["#b54937","#f29a75"],"🦞":["#ac493d","#f4a08b"],"🦐":["#d18475","#ffc8a7"],"🐚":["#b58373","#f9d4b1"],"💎":["#628bb5","#bedce9"],"🪨":["#888c95","#c7c8c2"],"🧱":["#a3644c","#db9b7a"],"🪵":["#93603a","#d4a36c"],"🌿":["#4c8852","#8ac078"],"🌾":["#bc9750","#efce84"],"🍲":["#b57a50","#f4c57b"],"⭐":["#d49b38","#ffe37f"],"🪙":["#c59232","#fce18b"],"🎃":["#c86630","#f7b650"],"📦":["#9d7149","#e4b97c"],"👾":["#745a8b","#bb9ecb"]};
const patterns={
 fruit:[".....gg.....","....gg......","..ookkoo....",".okkkkkko...","okhkkkkkko..","okhkkkkkko..","okkkkkkkko..","okkkkkkkko..",".okkkkkko...","..oooooo...."],
 berry:[".....gg.....","....ggo.....","..ookoo.....",".okkkkkko...","okhkhkhkko..","okkkkkkkko..",".ohkhkhko...","..okkkko....","...okko.....","....oo......"],
 root:["..gg.g......","...ggg......","....g.......","..okko......",".okhkko.....","..okkkko....","...okko.....","....okko....",".....oko....","......o....."],
 flower:["....oo......","..ookkoo....",".okhkkhko...","okkkookkko..",".okhkkhko...","..ookkoo....","....go......","...ggg.g....","....ggg.....","....g......."],
 mushroom:["............","...oooo.....","..okhhko....",".okkkkkko...","okhkkkkkko..","oooooooooo..","....oo......","....hh......","....hh......","...oooo....."],
 grain:[".....o......","....oko.....","..ogo.......","...ogoko....","....gko.....","..okgo......","...og.oko...","....gko.....","....g.......","....g......."],
 leafy:["...g..g.....","..gkgkg.....",".gkhkgkg....",".gkkkkg.....","..gkgg......","...ggggg....","....g.......","....g.......","....g.......","............"],
 egg:["....oo......","...ohko.....","..ohkkko....","..ohkkko....",".ohkkkkko...",".okkkkkko...",".okkkkkko...","..okkkko....","...oooo.....","............"],
 milk:["....oo......","...ohko.....","...ohko.....","..oooooo....","..ohhkko....","..ohkkko....","..okkkko....","..okkkko....","..oooooo....","............"],
 jar:["..oooooo....","..ohkkko....","..oooooo....",".ohhhkkko...",".ohkkkkko...",".okxxxxko...",".okxxxxko...",".okkkkkko...","..oooooo....","............"],
 cheese:["............","....oo......","..ookkoo....",".okkkkkkoo..","okhkkkkkkko.","okkkokkkkko.","okkkkkokkko.","okkokkkkkko.","ooooooooooo.","............"],
 fish:["............","...ooo......","..okhkoo..o.",".okkkkkkooko","oxkkkkkkkkoo",".okkkkhkooko","..okkkko..o.","...oooo.....",".....o......","............"],
 shell:["....oo......","..ookkoo....",".okhkhko....","okhkhkhko...","okkhkhkko...",".okhkhko....","..okhko.....","...oko......","....o.......","............"],
 crab:[".oo.....oo..","okko...okko.",".oo..o..oo..","..ookkkoo...",".okhkkhkko..","okkkkkkkkko.",".okkkkkkko..",".oo.oo.oo...","o..o..o..o..","............"],
 gem:[".....oo.....","....ohko....","...ohkkko...","..ohkkkkko..",".ohkkkkkkko.","..okkkkhko..","...okkkko...","....okko....",".....oo.....","............"],
 rock:["............","....oooo....","..ookhkoo...",".okkhkkkko..","okkkkkkkkko.","okhkkkkkkko.","okkkkkkkko..",".oooooooo...", "............","............"],
 bar:["............","............","...oooooo...",".oohhhhkko..","ohkkkkkkkko.","okkkkkkkkko.","ooooooooooo.","............","............","............"],
 wood:["..oo........",".ohko.......",".okkoo......","..okkko.....","...okkko....","....okkko...",".....okkko..","......okko..",".......oo...","............"],
 food:["............","....g.......","..ookkoo....",".okhkhkko...","ooooooooooo.",".ohhhhhkko..",".okkkkkkko..","..ooooooo...","............","............"],
 ring:["....oo......","...ohko.....","....oo......","..ookkoo....",".ok....ko...","ok......ko..","ok......ko..",".ok....ko...","..oooooo....","............"],
 tool:["...oooo.....","..ohhkkoo...","..ooooooo...",".....oo.....","....oo......","...oo.......","..oo........",".oo.........","oo..........","............"],
 star:[".....o......","....oko.....","....oko.....","ooookkoooo..",".okhkkhko...","..okkkko....","..okkkko....",".okko.oko...",".oo.....oo..","............"],
 coin:["....oooo....","..oohhkkoo..",".ohkkkkkkko.","ohkkohkkkko.","ohkokokkkko.","okkkohkkkko.",".okkkkkkko..","..ooooooo...","............","............"],
 machine:["..ooooooo...","..ohhkkko...","..okxkkko...",".ooooooooo..",".ohhkkkkko..",".okxxkkkko..",".okkkkkkko..",".okkkhkkko..",".ooooooooo..","............"],
 book:["..ooooooo...","..okkkkko...","..okhhkko...","..okkkkko...","..okhhkko...","..okkkkko...","..okkkkko...","..ohhhhho...","..ooooooo...","............"],
 box:["............","..ooooooo...",".ohhhhhkko..","ooooooooooo.","okkkkkkkkko.","okkkxkkkkko.","okkkkkkkkko.","ooooooooooo.","............","............"],
 building:[".....oo.....","....okko....","...okhkko...","..okkkkkoo..",".oooooooooo.","..ohkkkko...","..okxxkko...","..okxxkko...","..ooooooo...","............"],
 creature:["............","..ooooooo...",".okkkkkkko..","okhkkkkkhko.","okkxkkkxkko.","okkkkkkkkko.",".okkkkkkko..",".o.o.o.o.o..","............","............"],
};
Object.assign(patterns,{
 banana:[".oo.........",".oko........",".okko.......","..okko......","...okko.....","...ohkko..o.","....ohkkkoho",".....ohkkkko","......oooo..","............"],
 pineapple:["....gg......","..g.gg.g....","...gggg.....","...oooo.....","..okhkkko...",".ohkhkhkko..",".okhkhkhko..",".ohkhkhkko..","..ooooooo...","............"],
 pizza:["..ooooooo...","..ohhkkko...","...okxko....","...ohkko....","....okko....","....oxko....",".....oo.....",".....o......","............","............"],
 cake:["....oooo....","...ohhhho...","..oooooooo..","..oxxxxxxo..","..okkkkkko..","..oxxxxxxo..","..okkkkkko..","..oooooooo..","............","............"],
 bread:["............","...ooooo....","..ohhhkko...",".ohkhkkkko..",".okkkkkkko..",".okkkkkkko..","..ooooooo...","............","............","............"],
 eggplant:[".....gg.....","....gg......","....oo......","...ohko.....","...okko.....","..ohkkko....",".ohkkkkko...",".okkkkkko...","..oooooo....","............"],
 pumpkin:[".....g......","....gg......","..oooooo....",".okhkhkko...","okkhkhkkko..","okkhkhkkko..","okkhkhkkko..",".okhkhkko...","..oooooo....","............"],
 broccoli:["...ooo......","..okkkoo....",".okhkkkko...","okkkkkkkko..",".okkkkkko...","..ooookoo...","....ggo.....","....gg......","....gg......","............"],
 shellfish:["....oo......","...ohko.....","..ohkkko....",".ohkkkkko...","ohkhkhkkko..","okkkkkkkko..",".oooooo.....","............","............","............"],
 cup:["............","............","..oooooo....","..ohhhkoo...","..okkkkok...","..okkkkoo...","...ooo......","..oooooo....","............","............"],
 pepper:[".....gg.....","....go......","...okko.....","...okko.....","...okko.....","..ohko......","..okko......",".okko.......",".oo.........","............"],
 corn:["....oo......","...ohko.....","...ohko.....","..gkhkg.....","..gkhkg.....","..gkhkg.....","..ggkgg.....","...ggg......","....g.......","............"]
});
const shapes={
 "🍎":"fruit","🍒":"berry","🍓":"berry","🍊":"fruit","🍑":"fruit","🍅":"fruit","🍌":"banana","🍈":"fruit","🥭":"fruit","🥥":"fruit","🍍":"pineapple","🫐":"berry","🍇":"berry","🥕":"root","🥔":"root","🌶️":"pepper","🍆":"eggplant","🌽":"corn","🥦":"broccoli","🧅":"root","🌷":"flower","🌻":"flower","🌼":"flower","🍄":"mushroom","🥚":"egg","🥛":"milk","🧀":"cheese","🫙":"jar","🍯":"jar","🐟":"fish","🐡":"fish","🦀":"crab","🦞":"crab","🦐":"crab","🐙":"creature","🦑":"creature","🐚":"shell","🦪":"shell","🐌":"shell","🪼":"creature","💎":"gem","🪨":"rock","🧱":"bar","🪵":"wood","🌿":"leafy","🌾":"grain","🪴":"leafy","🍲":"food","🍽️":"food","🥗":"food","🍳":"food","🍕":"pizza","🍰":"cake","🥧":"food","🍞":"bread","🍪":"food","🥞":"food","🍣":"food","🍜":"food","🍝":"food","🌮":"food","🍔":"food","🍦":"food","☕":"cup","💍":"ring","⭐":"star","✨":"star","🪙":"coin","🎃":"pumpkin","📦":"box","🛠️":"tool","⛏️":"tool","🎣":"tool","⚙️":"machine","🔥":"star","🗿":"building","⏳":"building","👾":"creature","🦇":"creature","🐛":"creature","💀":"creature","🐍":"creature","🌱":"leafy"};
const palette=[["#61886e","#c0cba7"],["#9273a0","#d8b8ce"],["#a66d52","#e7bb93"],["#5d7f9e","#accbdb"],["#a48b46","#ddce8c"]];
function tile(size=24){const c=document.createElement("canvas");c.width=c.height=size;c.setAttribute("aria-hidden","true");return c}
export function pixelItem(name,group=""){
 const c=tile(24),ctx=c.getContext("2d");if(!ctx)return c;
 const sym=itemIcon(name,group);const n=hash(name);
 let shape=shapes[sym]||"box";
 if(/livro|compêndio|semanário|catálogo/i.test(name))shape="book";
 const [base,light]=colors[sym]||palette[n%palette.length];
 const p={o:"#4b3830",k:base,h:light,g:"#527b45",x:"#f5e1af"};
 const pattern=patterns[shape];
 for(let y=0;y<pattern.length;y++)for(let x=0;x<pattern[y].length;x++)if(p[pattern[y][x]]){ctx.fillStyle=p[pattern[y][x]];ctx.fillRect(x*2,y*2+2,2,2)}
 return c;
}
// Ícone genérico de pessoa: não busca semelhança com personagens do jogo.
export function genericPortrait(id){
 const c=tile(32),ctx=c.getContext("2d");if(!ctx)return c;const n=hash(id);
 const r=(x,y,w,h,col)=>{ctx.fillStyle=col;ctx.fillRect(x,y,w,h)};
 const skin=["#e1b38a","#ae7858","#f0cfab","#c59678","#80513f"][n%5], hair=["#5a4541","#4c3c32","#9b765b","#6c5d6b","#887146"][(n>>>4)%5], clothes=palette[(n>>>8)%5][0];
 r(0,0,32,32,"#e7d9b4");r(3,24,26,8,clothes);r(7,21,18,11,clothes);r(11,19,10,6,skin);r(8,4,16,17,"#4b3830");r(7,7,18,10,hair);r(10,8,12,13,skin);r(8,12,3,5,skin);r(21,12,3,5,skin);
 r(8,4,16,5,hair);r(11,2,10,3,hair);if(n%2)r(8,8,5,4,hair);else r(19,8,5,4,hair);
 r(12,13,2,2,"#46372f");r(18,13,2,2,"#46372f");r(15,17,3,1,"#a55e53");r(13,23,6,2,"#e5c8a1");return c;
}
