// Miniaturas ilustrativas (emoji Unicode), não são sprites do jogo.
// Emblemas de personagens representam ocupações/interesses, não retratos.
const simplify=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const rules=[
["🍳",/ovo frito|omelete/],["🥚",/ovo/],["🥛",/leite/],["🧀",/queijo/],["🍄",/cogumelo|morel|cantarelo|trufa/],
["🌻",/girassol/],["🌷",/tulipa/],["🌼",/narciso|dente-de-leao|papoula|jasmim|flor|rosa-de-fada/],
["🥕",/cenoura|raiz|chirivia/],["🥔",/batata|inhame/],["🍅",/tomate/],["🌶️",/pimenta/],["🌽",/milho/],["🍆",/berinjela/],["🥦",/brocolis|couve/],["🧅",/cebola|alho/],["🎃",/abobora/],["🍓",/morango/],["🫐",/mirtilo|amora|oxicoco/],["🍇",/uva|passa/],["🍎",/maca/],["🍌",/banana/],["🥥",/coco/],["🌵",/cacto/],["🍍",/abacaxi/],["🥭",/manga/],["🍒",/cereja/],["🍑",/pessego|damasco/],["🍊",/laranja/],["🍈",/melao/],["🌾",/trigo|arroz|feno|amaranto/],
["🦞",/lagosta|lagostim/],["🦀",/caranguejo/],["🦐",/camarao/],["🐙",/polvo/],["🦑",/lula/],["🐌",/lesma|caramujo|caracol|escargo/],["🦪",/ostra|mexilhao|marisco|berbigao/],["🐚",/concha/],["🐡",/baiacu/],["🪼",/geleia do (mar|rio|caverna)/],["🌿",/algas|musgo|fibra|samambaia/],
["🍕",/pizza/],["🥞",/panqueca/],["🍰",/bolo|pudim/],["🥧",/torta/],["🍪",/biscoito/],["🍞",/pao/],["🍜",/sopa|caldo|ensopado|guisado/],["🥗",/salada/],["🍝",/espaguete|ravioli/],["🍣",/sashimi|hossomaki/],["🌮",/taco|tortilha/],["🍔",/hamburguer/],["🍦",/sorvete/],["☕",/cafe expresso|grao de cafe/],
["🪵",/madeira|tronco/],["🪨",/pedra|minerio|carvao|geodo|argila/],["💎",/quartzo|cristal|agua-marinha|iridio/],["🧱",/barra|tijolo/],["🍯",/mel|xarope/],["🫙",/geleia|picles|conserva|maionese|resina|alcatrao|seiva/],["🧶",/tecido|la$/],["🪶",/pena/],["🦇",/morcego/],["🦴",/osso/],["🔋",/pilhas/],["🪙",/pagamento|ouros/],["✨",/essencia|po de fada/],
["💍",/anel/],["🎣",/isca|anzol|boia|covo/],["🪧",/placa/],["📦",/bau/],["🪴",/vaso|muda|semente|broto/],["🚿",/aspersor/],["🔥",/fornalha|forno|tocha|braseiro|fogueira/],["⚙️",/maquina|prensa|gerador|incubador|moedor|esmagador|funil/],["🗿",/obelisco|estatua|totem/],["⏳",/relogio/],["🎵",/flauta|bateria|jukebox/],["🪜",/escadaria/],["🛠️",/bigorna|miniforja/],["🐟",/peixe|sardinha|atum|salm[aã]o|enguia|carpa|bagre|achiga|truta|tilapia|anchova/]
];
export function itemIcon(name,group=""){
 const n=simplify(name);
 if(group==="stardrops")return "⭐";
 if(group==="monsters")return /morcego/.test(n)?"🦇":/caranguejo/.test(n)?"🦀":/inseto/.test(n)?"🐛":/serpente/.test(n)?"🐍":/esqueleto/.test(n)?"💀":"👾";
 for(const [icon,pattern] of rules)if(pattern.test(n))return icon;
 return ({fishing:"🐟",cooking:"🍽️",crafting:"🛠️",shipping:"🌱",obelisks:"🗿",clock:"⏳",fish:"🐟",pantry:"🥕",boiler:"⛏️",vault:"🪙",crafts:"🌿",bulletin:"📦"})[group]||"📦";
}
export const villagerEmblems={Abigail:"🎮",Alex:"🏈",Elliott:"🖋️",Emily:"🧵",Haley:"📷",Harvey:"🩺",Leah:"🎨",Maru:"🔭",Penny:"📚",Sam:"🎸",Sebastian:"💻",Shane:"🐔",Caroline:"🌱",Clint:"⚒️",Demetrius:"🔬",Dwarf:"⛏️",Evelyn:"🌷",George:"📰",Gus:"🍲",Jas:"🧸",Jodi:"🏡",Kent:"✉️",Krobus:"🌙",Leo:"🦜",Lewis:"🏛️",Linus:"🏕️",Marnie:"🐄",Pam:"🚌",Pierre:"🛒",Robin:"🪚",Sandy:"🌵",Vincent:"🐌",Willy:"🎣",Wizard:"🔮"};
