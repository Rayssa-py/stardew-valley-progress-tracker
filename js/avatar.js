// Desenho original em pixel art; nenhuma textura ou sprite do jogo é utilizado.
export const opcoes = {
    pele: ["#fce4c5","#f9d5b3","#f2c59d","#edb889","#e9ab7c","#dfa171","#d69665","#d08c5e","#c88355","#bd784d","#b66f48","#ad6744","#a2613e","#98583a","#905137","#864a33","#7a432d","#703c2b","#663728","#5c3025","#532b22","#48251f","#3c211c","#321c19"],
    cabelo: ["Curto ondulado","Franja lateral","Cachos","Bob","Comprido","Rabo de cavalo","Coque","Tranças","Moicano","Topete","Afro","Raspado","Chanel com franja","Dois coques"],
    camisa: ["Lisa","Listras horizontais","Listras verticais","Xadrez","Jardineira","Colete","Camisa com gola","Camiseta com bolso","Cardigã","Blusa de flores","Jaqueta","Moletom","Avental","Camiseta com estrela"],
    calca: ["Calça reta","Shorts","Saia","Calça com dobra"],
    acessorio: ["Nenhum","Óculos redondos","Óculos quadrados","Laço","Presilha","Lenço","Brincos","Boné","Chapéu de palha","Headband","Flor","Barba curta","Bigode","Faixa"],
    corCamisa: ["#ad6543","#e3b748","#507d49","#477aa0","#8765a9","#c7738c","#ece1c1","#555b68"]
};
const padrao = {pele:3,cabelo:0,camisa:4,calca:0,acessorio:0,corCamisa:2,corCabelo:"#70432c",corOlhos:"#426a53",corCalca:"#41647b",corAcessorio:"#e6b24c"};
const cores = ["corCabelo","corOlhos","corCalca","corAcessorio"];
export function normalizarAvatar(valor={}) {
    const a={...padrao};
    for(const k of Object.keys(opcoes)){
        const n=valor?.[k];
        if(Number.isInteger(n)&&n>=0&&n<opcoes[k].length)a[k]=n;
    }
    for(const k of cores) if(typeof valor?.[k]==="string"&&/^#[0-9a-f]{6}$/i.test(valor[k]))a[k]=valor[k];
    return a;
}
export function sortearAvatar() {
    const a=normalizarAvatar();
    for(const k of Object.keys(opcoes))a[k]=Math.floor(Math.random()*opcoes[k].length);
    const paleta=["#493026","#8b5639","#d29b57","#9c544e","#302d36","#e4cda6","#627ca0","#99577d"];
    a.corCabelo=paleta[Math.floor(Math.random()*paleta.length)];
    return a;
}
// Cada mapa é uma pequena camada de sprite desenhada pixel a pixel.
// Paleta dinâmica: o mesmo desenho aceita os tons já salvos no banco.
const R=(rows)=>rows.trim().split("\n").map(s=>s.trim());
const head=R(`
.....oooo.....
...ooHHHHoo...
..oHHHHHHHHo..
.oHHHHssssSHo.
.oHHHHssssSSo.
.oHHHssssSSSo.
oSHHsweeSeeso.
oSHHsweeSeeso.
.oSHssssSSSSo.
.oSHsssNSSSso.
..oSSssssSso..
...ooSSSooo...
.....oSSo.....
`);
const torso=R(`
.....ooNNoo.....
...ooHHHhhHoo...
..oHHHHhHHhHho..
.oHHHHHHHHhhhho.
.oHHoHHHHHHohho.
.oSSoHHHHhhoss o.
..oSoHHHHhh oSo.
..oSoHHHHhh oSo.
...ooHHHHhh oo..
.....oHHhho.....
.....oooooo.....
`.replaceAll(" ",""));
const legs=R(`
..oooooo....
.oHHHhhooo..
.oHHHhoHho..
.oHHHhoHho..
.oHHHhoHho..
.oHHh.oHho..
.oHHh.oHho..
.oHHh.oHho..
.oooo.oooo..
oBBBo.oBBBo.
oBBbo.oBBbo.
.oooo..oooo.
`);
const hairMaps=[
R(`....oooo....
..ooHHHHoo..
.oHLHLHHhho.
oHLHHHHHhhho
oLHHLHHHhhho
oHHHhHHhhhoo
oHh..HHh...o
.o.........o`),
R(`...ooooo....
.ooLLHHHoo..
oLLLHHHHhho.
oLLHHHHhhhho
oHHHHhhhHHho
oHHhhh...Hho
oHh......hho
.o........o.`),
R(`..ooo.ooo...
.ollHollHoo.
oLHHLoLHHHho
oHLHHLHhLHho
oHLHhhLHHhho
oHhLh..HLhho
oHh.....hHho
.o.......oo.`),
R(`...oooooo...
.ooLHHHHhoo.
oLLHHHHHhhho
oLHHHHHHhhho
oHHHHhhhHHho
oHHh.....Hho
oHHh.....Hho
oHhh.....hho
oHhh.....hho
.oo.......oo`),
R(`...oooooo...
.ooLLHHHhoo.
oLHLLHHHhhho
oHHLLHHhhhho
oHLHHHhhHHho
oHHh.....Hho
oHHh.....Hho
oHHh.....Hho
oHHh.....Hho
oHHh.....Hho
oHHh.....Hho
.oho.....oho
..o.......o.`),
R(`....oooo....
..ooHHHHoo..
.oLLHHHHhho.
oLHHHHHHhhho
oHHHHHHhhhho
oHHh.....Hho
.o.........o`),
R(`..ooHHoo....
.oLHHHHho...
.oHHHHhho...
..ooHHo.....
..ooLLHooo..
.oLLHHHHhho.
oHHHHHHhhhho
oHHhhh.HHHho
oHh........o
.o.........o`),
R(`...oooooo...
.ooLHHHHhoo.
oLHHHHLHhhho
oHHHHLHHhhho
oHHhh.HHHhho
oHHh.....Hho
oLh.......Ho
oHh.......Lo
oLh.......Ho
oHh.......Lo
oLh.......Ho
.o.........o`),
R(`.....oo.....
....oLHo....
...oLLHho...
...oLHHho...
...oHHhho...
..oHHHHhho..
..ooHhhoo...
.o.........o`),
R(`...oooooo...
.ooLLHHHHoo.
oLLLHHHHhhho
oLLHHHHHhhho
oLHHHHHHhhoo
oHh........o
.o.........o`),
R(`...oooooo...
.oolHHlHhoo.
oLHHLHHlHHho
oHLlHHLHhHho
oLHHhlHHHhho
oHHLHHLHhhho
oHhl....HHho
oHh......Hho
.oo......oo.`),
R(`....oooo....
..oohhhhoo..
.oHHhhhhHho.
oHhhhhhhhHho
.ohhhhhhhho.
..o......o..`),
R(`...oooooo...
.ooLLHHHhoo.
oLHHHHHHhhho
oHHHHHHHhhho
oHHHHHHHhhho
oHhHHHHHhHho
oHh......Hho
oHh......Hho
.oo......oo.`),
R(`oo......oo..
oLoo..ooLHo.
oLLooooHHHho
.ooLHHHHhoo.
oLLHHHHHhhho
oHHHHHHHhhho
oHHhh..HHhho
.o.........o`)
];
const rearHair={
    4:R(`..oooooooo..
.oHHHHHHHHho
oHHHHHHHHhho
oHHHHHHHHhho
oHHHHHHHHhho
oHHHHHHHHhho
oHHHHHHHHhho
oHHHHHHHHhho
oHHHHHHHHhho
oHHHHHHHHhho
oHHHHHHHHhho
oHHHhhhhhhho
.ooHHhhhhoo.
..oooooooo..`),
    5:R(`........oo..
.......oLHo.
......oLHhho
......oHHhho
......oHHhho
......oHHhho
.......oHho.
........oo..`),
    7:R(`..oooooooo..
.oHHHHHHHHho
oHHHHHHHHhho
oHHHHHHHHhho
oHHHHHHHHhho
oHHHHHHHHhho
oHHHHHHHHhho
oHHHHHHHHhho
oHHHhhhhhhho
.oooooooooo.`)
};
function blend(hex,other,n){
    return "#"+[1,3,5].map(i=>Math.round(parseInt(hex.slice(i,i+2),16)*(1-n)+parseInt(other.slice(i,i+2),16)*n).toString(16).padStart(2,"0")).join("");
}
function material(hex,outline){
    return {H:hex,h:blend(hex,"#251c2a",.28),L:blend(hex,"#ffe8bc",.24),l:blend(hex,"#fff2db",.12),o:outline};
}
export function desenharAvatar(canvas,valor,mini=false){
    const a=normalizarAvatar(valor),ctx=canvas.getContext("2d");
    if(!ctx)return;
    canvas.width=32;canvas.height=40;ctx.imageSmoothingEnabled=false;
    const px=(x,y,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,1,1)};
    const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
    const stamp=(x,y,map,pal)=>{map.forEach((row,dy)=>[...row].forEach((v,dx)=>{if(pal[v])px(x+dx,y+dy,pal[v])}))};
    const line=(x,y,w,c)=>rect(x,y,w,1,c);
    const outline="#3c2c34",skin=opcoes.pele[a.pele],hair=a.corCabelo,shirt=opcoes.corCamisa[a.corCamisa],pants=a.corCalca,acc=a.corAcessorio;
    const HP=material(hair,outline),TP=material(shirt,outline),PP=material(pants,outline),AP=material(acc,outline);
    // Cenário rural próprio, com contraste suave para valorizar a silhueta.
    rect(0,0,32,40,mini?"#e9c995":"#b5d8d1");
    if(!mini){
        rect(0,0,32,12,"#b8ddd7");rect(0,12,32,6,"#d2e5c6");rect(0,18,32,22,"#a9b979");
        stamp(0,15,R(`...ggg...................gggg...
..gggggg..gggg.........gggggggg.
gggggggggggggggggggggggggggggggg
gggggggggggggggggggggggggggggggg`),{g:"#72996f"});
        rect(0,33,32,7,"#b9bc7c");line(0,33,32,"#a0a866");
        for(const [x,y] of [[2,32],[4,25],[27,29],[29,36],[7,38],[24,23]]){px(x,y,"#5e855a");px(x,y-1,"#d9d99c");px(x+1,y,"#f3dfa1")}
        stamp(6,35,R(`...ssssssssss...
.sssssssssssssss
ssssssssssssssss
..ssssssssssss..`),{s:"#849460"});
    }
    if(rearHair[a.cabelo])stamp(10,8,rearHair[a.cabelo],HP);
    // Calçados e parte inferior, com contorno quebrado e sombras.
    stamp(10,25,legs,{...PP,B:"#775047",b:"#503840"});
    if(a.calca===1){
        for(let y=29;y<=33;y++)for(const x of [12,13,17,18])px(x,y,y===33?blend(skin,"#38242b",.28):skin);
        line(11,28,4,PP.h);line(16,28,4,PP.h);
    }else if(a.calca===2){
        stamp(9,25,R(`..oooooooo..
.oHHHHHHHho.
.oHHHHHHHho.
oHHHHHHHHhho
oHHhHHhHHhho
oHHhHHhHHhho
.oooooooooo.`),PP);
        for(let y=32;y<=33;y++)for(const x of [12,13,17,18])px(x,y,skin);
    }else if(a.calca===3){line(11,32,4,PP.L);line(16,32,4,PP.L)}
    // Manga, gola e mãos: uma camada comum a todas as roupas.
    stamp(8,17,torso,{...TP,N:skin,S:skin,s:blend(skin,"#482d39",.25)});
    const accent="#e8d9ac";
    switch(a.camisa){
        case 1:line(13,21,7,TP.L);line(13,24,7,TP.h);break;
        case 2:for(let x=13;x<20;x+=3)rect(x,19,1,8,TP.h);break;
        case 3:for(let x=13;x<20;x+=3)rect(x,19,1,8,TP.h);for(let y=21;y<27;y+=3)line(13,y,7,TP.L);break;
        case 4:stamp(12,19,R(`P.....P
P.....P
P.....P
PbbbbbP
PPPPPPP
PPppPPP
PPPPPPP
PPPPPPP`),{P:pants,p:PP.h,b:"#d6b272"});break;
        case 5:stamp(12,19,R(`H.....h
HH...hh
HHH.hhh
HHH.hhh
HHH.hhh
HHH.hhh
HHH.hhh`),{H:TP.h,h:TP.h});break;
        case 6:stamp(13,19,R(`cc.cc
.c.c.
..o..
..o..
..o..`),{c:accent,o:TP.h});break;
        case 7:stamp(17,21,R(`LLL
Hhh
.H.`),TP);break;
        case 8:rect(12,20,2,7,TP.h);rect(19,20,1,7,TP.h);rect(15,19,2,8,accent);for(let y=21;y<27;y+=2)px(17,y,TP.h);break;
        case 9:for(const [x,y] of [[13,21],[18,23],[14,25]]){px(x,y,"#f0d4a0");px(x+1,y-1,"#c98080");px(x+1,y,"#e0b58e")}break;
        case 10:rect(15,19,1,8,accent);line(12,23,3,TP.h);line(17,23,3,TP.h);break;
        case 11:line(13,19,6,TP.h);line(14,20,4,TP.L);px(13,22,accent);px(18,22,accent);line(14,25,5,TP.h);break;
        case 12:stamp(12,20,R(`a.....a
aaaaaaa
aaaaaaa
aaaAAAA
aaaAaaA
aaaAAAA
aaaaaaa`),{a:"#e9cf9c",A:"#b99b70"});break;
        case 13:stamp(14,21,R(`..g..
.ggg.
ggggg
.ggg.
.g.g.`),{g:"#f5d285"});break;
    }
    const face={o:outline,H:blend(skin,"#fff1d4",.23),s:skin,S:blend(skin,"#523043",.24),N:blend(skin,"#ad6250",.31),e:a.corOlhos,w:"#f0e5d1"};
    stamp(9,5,head,face);
    // Olhos pequenos, assimétricos e com pontos de luz; rosto com profundidade.
    px(13,12,outline);px(14,12,a.corOlhos);px(19,12,outline);px(20,12,a.corOlhos);
    px(15,15,face.N);px(16,16,face.S);px(17,16,face.N);
    const yHair=[4,4,4,4,4,4,1,4,2,3,4,5,4,2][a.cabelo];
    stamp(10,yHair,hairMaps[a.cabelo],HP);
    // Acessórios em camadas separadas e com sombreado.
    switch(a.acessorio){
        case 1:stamp(12,11,R(`.oo.oo.
o..o..o
o..o..o
.oo.oo.`),{o:acc});break;
        case 2:stamp(11,11,R(`oooo.oooo
o..ooo..o
oooo.oooo`),{o:acc});break;
        case 3:stamp(19,4,R(`oho.Ho
oHhooHo
.ooLoo.
.o...o.`),AP);break;
        case 4:stamp(20,9,R(`LLL
.hh`),AP);break;
        case 5:stamp(12,17,R(`HHHHHHHH
.HHHhhh.
...hHH..
....Hh..`),AP);break;
        case 6:px(10,16,AP.L);px(21,16,AP.L);px(10,17,acc);px(21,17,acc);break;
        case 7:stamp(10,3,R(`..oooooo...
.oLLHHHHoo.
oLHHHHHHhho
oHHHHHHHhho
.ooooooooooo
.......hhhh.`),AP);break;
        case 8:stamp(8,2,R(`....oooo....
...oLLHHo...
...oHHHho...
..oHHHHHho..
.oooooooooo.
oLLLLLLLLLhho
.oooooooooo.`),{...material("#dcb774","#80603f"),h:acc});break;
        case 9:stamp(10,8,R(`LLLLLLLLLLL
.hhhhhhhhh.`),AP);break;
        case 10:stamp(20,6,R(`.L.
LHL
.HL
..h`),AP);break;
        case 11:stamp(12,15,R(`o.....o
HH...Hh
.HHHhh.
..ooo..`),HP);break;
        case 12:stamp(13,14,R(`HH.Hh
.h.h.`),HP);break;
        case 13:stamp(10,9,R(`HHHHHHHHHHH
.hhhhhhhhh.
.........Hh
.........Hh`),AP);break;
    }
}
