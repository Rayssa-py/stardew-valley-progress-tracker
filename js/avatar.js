// Desenho original em pixel art; nenhuma textura ou sprite do jogo é utilizado.
export const opcoes = {
    pele: ["#fce4c5","#f9d5b3","#f2c59d","#edb889","#e9ab7c","#dfa171","#d69665","#d08c5e","#c88355","#bd784d","#b66f48","#ad6744","#a2613e","#98583a","#905137","#864a33","#7a432d","#703c2b","#663728","#5c3025","#532b22","#48251f","#3c211c","#321c19"],
    cabelo: ["Curto ondulado","Franja lateral","Cachos","Bob","Comprido","Rabo de cavalo","Coque","Tranças","Moicano","Topete","Afro","Raspado","Chanel com franja","Dois coques","Curto com risca","Ondas longas","Coque lateral","Tranças curtas"],
    camisa: ["Lisa","Listras horizontais","Listras verticais","Xadrez","Jardineira","Colete","Camisa com gola","Camiseta com bolso","Cardigã","Blusa de flores","Jaqueta","Moletom","Avental","Camiseta com estrela","Suéter com losangos","Camiseta com coração","Jaqueta com bolsos","Camisa de poás"],
    calca: ["Calça reta","Shorts","Saia","Calça com dobra"],
    acessorio: ["Nenhum","Óculos redondos","Óculos quadrados","Laço","Presilha","Lenço","Brincos","Boné","Chapéu de palha","Headband","Flor","Barba curta","Bigode","Faixa","Tiara de folhas","Óculos coloridos","Boina"],
    corCamisa: ["#ad6543","#e3b748","#507d49","#477aa0","#8765a9","#c7738c","#ece1c1","#555b68"]
};
const padrao = {pele:3,cabelo:0,camisa:4,calca:0,acessorio:0,corCamisa:2,corCabelo:"#70432c",corOlhos:"#426a53",corCalca:"#41647b",corAcessorio:"#e6b24c"};
export const pelagens = {
    gato: ["Laranja", "Cinza", "Preto", "Creme", "Branco e manchas"],
    cachorro: ["Caramelo", "Marrom", "Preto", "Creme", "Branco e manchas"]
};
const cores = ["corCabelo","corOlhos","corCalca","corAcessorio"];
const cleanPetName=v=>typeof v==="string"?Array.from(v.replace(/[\u0000-\u001f\u007f]/g," ").trim()).slice(0,28).join(""):"";
export function normalizarAvatar(valor={}) {
    const a={...padrao};
    for(const k of Object.keys(opcoes)){
        const n=valor?.[k];
        if(Number.isInteger(n)&&n>=0&&n<opcoes[k].length)a[k]=n;
    }
    for(const k of cores) if(typeof valor?.[k]==="string"&&/^#[0-9a-f]{6}$/i.test(valor[k]))a[k]=valor[k];
    a.petVariant = Number.isInteger(valor?.petVariant) && valor.petVariant >= 0 && valor.petVariant < 5 ? valor.petVariant : 0;
    for(const k of ["corPelePersonalizada","corCamisaPersonalizada"])if(typeof valor?.[k]==="string"&&/^#[0-9a-f]{6}$/i.test(valor[k]))a[k]=valor[k];
    const petName=cleanPetName(valor?.petName);if(petName)a.petName=petName;
    if(Array.isArray(valor?.pets)){a.pets=valor.pets.slice(0,6).filter(p=>p&&["gato","cachorro"].includes(p.type)).map(p=>({type:p.type,name:cleanPetName(p.name),breed:Number.isInteger(p.breed)&&p.breed>=0&&p.breed<=999999?p.breed:null}));if(!a.pets.length)delete a.pets;}
    if(valor?.sourceStyles&&typeof valor.sourceStyles==="object"){const raw={};for(const k of ["pele","cabelo","camisa","calca","acessorio"]){const v=valor.sourceStyles[k];if(Number.isInteger(v)&&Math.abs(v)<=999999||typeof v==="string"&&/^[A-Za-z0-9_.() -]{1,35}$/.test(v))raw[k]=v;}if(Object.keys(raw).length)a.sourceStyles=raw;}
    return a;
}
export function sortearAvatar() {
    const a=normalizarAvatar();
    for(const k of Object.keys(opcoes))a[k]=Math.floor(Math.random()*opcoes[k].length);
    const paleta=["#493026","#8b5639","#d29b57","#9c544e","#302d36","#e4cda6","#627ca0","#99577d"];
    a.corCabelo=paleta[Math.floor(Math.random()*paleta.length)];
    return a;
}
function sombra(hex,fator=.68){
    return "#"+[1,3,5].map(i=>Math.round(parseInt(hex.slice(i,i+2),16)*fator).toString(16).padStart(2,"0")).join("");
}
export function desenharAvatar(canvas,valor,pet="nenhum") {
    const a=normalizarAvatar(valor),ctx=canvas.getContext("2d");
    if(!ctx)return;
    const temPet=pet==="gato"||pet==="cachorro";
    canvas.width=temPet?44:32;canvas.height=40;ctx.imageSmoothingEnabled=false;
    const r=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
    const pele=a.corPelePersonalizada||opcoes.pele[a.pele],esc=sombra(pele),cabelo=a.corCabelo,cs=sombra(cabelo),camisa=a.corCamisaPersonalizada||opcoes.corCamisa[a.corCamisa],ss=sombra(camisa),calca=a.corCalca,ps=sombra(calca),ac=a.corAcessorio,cont="#382a2c";
    // Paisagem original: céu, colinas, flores e chão.
    r(0,0,canvas.width,40,"#a7d7dc");r(0,20,canvas.width,20,"#78a960");r(0,19,7,9,"#649350");r(25,15,7,13,"#679956");r(0,32,canvas.width,8,"#a5bf72");
    if(temPet){r(32,17,12,12,"#679956");r(35,29,1,3,"#548146");r(34,29,3,1,"#fff0c1");r(40,37,1,3,"#548146");r(39,37,3,1,"#fff0c1");}
    for(const [x,y] of [[2,31],[28,29],[6,36],[25,37]]){r(x,y,1,3,"#548146");r(x-1,y,3,1,"#fff0c1")}
    r(8,35,16,2,"#567c4b");
    // Cabelo posterior, silhueta e rosto.
    if([3,4,5,7,12].includes(a.cabelo)){r(6,6,20,17,cs);r(7,7,18,15,cabelo);if(a.cabelo===4||a.cabelo===7){r(6,20,4,8,cabelo);r(22,20,4,8,cabelo)}}
    r(10,3,12,2,cont);r(8,5,16,3,cont);r(7,8,18,10,cont);r(9,18,14,3,cont);
    r(9,8,14,10,pele);r(10,18,12,2,pele);r(8,12,2,4,pele);r(22,12,2,4,pele);
    r(10,17,12,1,esc);r(12,12,2,2,cont);r(18,12,2,2,cont);r(12,12,1,1,a.corOlhos);r(18,12,1,1,a.corOlhos);r(15,15,2,1,esc);
    // Silhuetas variadas de cabelo, desenhadas no canvas.
    r(9,5,14,3,cabelo);r(8,7,16,2,cabelo);
    switch(a.cabelo){
        case 0:r(10,4,5,2,cabelo);r(17,3,5,3,cabelo);r(9,8,3,3,cabelo);r(20,8,3,2,cs);break;
        case 1:r(9,6,9,3,cabelo);r(10,9,6,2,cabelo);r(18,8,5,2,cs);break;
        case 2:for(let x=7;x<25;x+=4){r(x,5+(x%3),4,4,cabelo);r(x,8,2,2,cs)}break;
        case 3:r(8,7,4,12,cabelo);r(21,7,4,12,cabelo);break;
        case 4:r(7,8,3,13,cabelo);r(22,8,3,13,cabelo);r(10,6,3,3,cabelo);break;
        case 5:r(24,9,4,12,cabelo);r(25,8,3,2,cs);break;
        case 6:r(13,1,6,5,cabelo);r(14,0,4,2,cs);break;
        case 7:for(let y=11;y<26;y+=3){r(6+(y%2),y,4,3,cabelo);r(22-(y%2),y,4,3,cabelo);r(7,y,1,1,cs)}break;
        case 8:r(13,1,6,8,cabelo);r(12,3,2,5,cs);break;
        case 9:r(9,3,13,5,cabelo);r(11,2,8,2,cabelo);r(9,7,6,2,cs);break;
        case 10:r(6,5,20,5,cabelo);r(8,2,16,5,cabelo);r(6,10,3,5,cabelo);r(23,10,3,5,cabelo);break;
        case 11:r(9,5,14,3,cs);r(8,8,16,1,cabelo);break;
        case 12:r(8,7,3,11,cabelo);r(21,7,3,11,cabelo);r(11,8,10,3,cabelo);break;
        case 13:r(5,3,6,6,cabelo);r(21,3,6,6,cabelo);break;
        case 14:r(9,4,7,3,cabelo);r(17,5,6,2,cabelo);r(16,5,1,4,cs);break;
        case 15:r(7,8,3,15,cabelo);r(22,8,3,15,cabelo);r(6,18,4,5,cs);r(23,19,4,5,cabelo);break;
        case 16:r(20,2,7,6,cabelo);r(23,7,4,3,cs);break;
        case 17:for(let y=9;y<18;y+=3){r(7,y,3,2,cabelo);r(22,y,3,2,cabelo)}break;
    }
    // Corpo, braços e roupas.
    r(11,20,10,1,cont);r(14,19,4,3,pele);r(9,21,14,10,cont);r(6,22,4,8,cont);r(22,22,4,8,cont);
    r(7,23,3,5,camisa);r(23,23,3,5,camisa);r(7,28,3,3,pele);r(23,28,3,3,pele);r(10,22,12,8,camisa);r(10,29,12,1,ss);
    switch(a.camisa){
        case 1:r(10,24,12,1,"#f0dfbb");r(10,27,12,1,"#f0dfbb");break;
        case 2:for(let x=11;x<22;x+=4)r(x,22,1,8,ss);break;
        case 3:for(let x=10;x<22;x+=3)r(x,22,1,8,ss);for(let y=23;y<30;y+=3)r(10,y,12,1,"#e6c98d");break;
        case 4:r(12,22,2,8,calca);r(18,22,2,8,calca);r(12,25,8,5,calca);r(12,24,1,1,"#f5ce75");r(19,24,1,1,"#f5ce75");break;
        case 5:r(12,22,2,8,ss);r(18,22,2,8,ss);r(15,25,2,5,"#e9ce9c");break;
        case 6:r(12,22,3,2,"#f5e4c3");r(17,22,3,2,"#f5e4c3");r(15,24,2,6,ss);break;
        case 7:r(18,24,3,3,ss);break;
        case 8:r(10,22,2,8,ss);r(20,22,2,8,ss);r(15,22,2,8,"#ead7b1");break;
        case 9:for(const [x,y] of [[11,23],[18,24],[14,27],[20,28]]){r(x,y,2,2,"#f5d285");r(x+1,y+1,1,1,"#f4ddd1")}break;
        case 10:r(15,22,2,8,"#e4c9a3");r(10,27,3,2,ss);r(19,27,3,2,ss);break;
        case 11:r(12,22,8,2,ss);r(13,27,6,2,ss);break;
        case 12:r(12,23,8,7,"#f1dbad");r(14,26,4,2,ss);break;
        case 13:r(15,23,2,5,"#f5d285");r(13,25,6,1,"#f5d285");break;
        case 14:for(const x of [12,17]){r(x,23,2,5,ss);r(x-1,25,4,1,"#f1dbad")}break;
        case 15:r(13,24,2,2,"#f1b7a3");r(17,24,2,2,"#f1b7a3");r(13,26,6,1,"#f1b7a3");r(14,27,4,1,"#f1b7a3");r(15,28,2,1,"#f1b7a3");break;
        case 16:r(15,22,2,8,ss);r(11,25,3,3,ss);r(18,25,3,3,ss);break;
        case 17:for(const [x,y] of [[11,23],[16,23],[20,26],[12,28],[17,28]])r(x,y,1,1,"#f1dbad");break;
    }
    if(a.calca===2){r(9,30,14,4,cont);r(10,30,12,3,calca);r(12,34,3,2,pele);r(17,34,3,2,pele)}
    else{r(10,30,12,5,cont);r(11,30,4,a.calca===1?2:5,calca);r(17,30,4,a.calca===1?2:5,calca);if(a.calca===1){r(11,32,4,3,pele);r(17,32,4,3,pele)}if(a.calca===3){r(11,34,4,1,ps);r(17,34,4,1,ps)}}
    r(10,35,6,2,cont);r(17,35,6,2,cont);
    switch(a.acessorio){
        case 1:r(10,11,5,1,ac);r(17,11,5,1,ac);r(10,14,5,1,ac);r(17,14,5,1,ac);r(10,12,1,2,ac);r(14,12,1,2,ac);r(17,12,1,2,ac);r(21,12,1,2,ac);r(15,12,2,1,ac);break;
        case 2:r(9,11,6,1,ac);r(17,11,6,1,ac);r(9,14,6,1,ac);r(17,14,6,1,ac);r(9,12,1,2,ac);r(14,12,1,2,ac);r(17,12,1,2,ac);r(22,12,1,2,ac);r(15,12,2,1,ac);break;
        case 3:r(18,3,4,4,ac);r(23,3,4,4,ac);r(22,4,1,2,"#f8dfa8");break;
        case 4:r(20,8,4,2,ac);break;
        case 5:r(11,20,10,3,ac);r(18,23,3,4,ac);break;
        case 6:r(8,16,2,3,ac);r(22,16,2,3,ac);break;
        case 7:r(8,4,16,5,ac);r(19,8,8,2,ac);break;
        case 8:r(8,2,16,5,"#d8af62");r(5,7,22,2,"#e8c77d");r(8,6,16,1,ac);break;
        case 9:r(8,7,16,2,ac);break;
        case 10:r(20,4,5,5,ac);r(22,6,1,1,"#f6d470");break;
        case 11:r(11,17,10,2,cabelo);r(13,19,6,1,cs);break;
        case 12:r(12,15,3,1,cabelo);r(17,15,3,1,cabelo);break;
        case 13:r(8,8,16,2,ac);r(24,9,2,6,ac);break;
        case 14:r(8,6,16,1,ac);for(const x of [10,15,20])r(x,4,2,3,"#72a35d");break;
        case 15:r(9,11,6,4,ac);r(17,11,6,4,ac);r(15,12,2,1,ac);r(11,12,2,2,"#a7d7dc");r(19,12,2,2,"#a7d7dc");break;
        case 16:r(8,2,16,5,ac);r(7,6,18,2,ac);r(10,1,11,1,ac);r(13,6,7,1,cs);break;
    }

    // Animal de estimação original, ao lado do fazendeiro, sem cobrir o avatar.
    if(temPet)desenharAnimal(ctx,pet,a.petVariant);
}

// Mapas de pixels independentes para as silhuetas do gato e do cachorro.
const mapaGato=[
    "..o...o.....",
    ".oho.oho....",
    ".ohhohhho...",
    ".oHHHHHHo...",
    ".oHeHeHHo..o",
    "..oHnHHo..oh",
    "...oHHooooho",
    "...oHHHHhhho",
    "...oHHHHhhoo",
    "...oHHHHhho.",
    "...oHohHo...",
    "...ooo.oo..."
];
const mapaCachorro=[
    "..ooooo......",
    ".ohHHHhoo....",
    "oohHHHhhoo...",
    "ohHeHeHhho...",
    "ohHnnHHhoo...",
    ".ooHHHoo....o",
    "...oHHoooooho",
    "...oHHHHHHhho",
    "...oHHHHHhho.",
    "...oHHHHHhho.",
    "...oHooHoo...",
    "...ooo.ooo..."
];
function desenharAnimal(ctx,pet,variant){
    const coresPet=pet==="gato"?["#d99753","#89939b","#514b55","#e6cb9e","#f5e6cf"]:["#d4a05d","#966148","#4f4951","#e4cda8","#f5e6cf"];
    const cor=coresPet[variant]||coresPet[0];
    const paleta={o:"#423033",h:sombra(cor,.72),H:cor,e:"#38413b",n:"#704647"};
    const mapa=pet==="gato"?mapaGato:mapaCachorro;
    ctx.fillStyle="#567c4b";ctx.fillRect(29,36,13,1);
    mapa.forEach((linha,y)=>[...linha].forEach((ch,x)=>{
        if(!paleta[ch])return;
        ctx.fillStyle=variant===4&&ch==="H"&&(x+y)%5<2?"#9a7e65":paleta[ch];ctx.fillRect(29+x,25+y,1,1);
    }));
}
