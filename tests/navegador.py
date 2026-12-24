"""Teste local com Supabase simulado. Não usa contas, banco ou arquivos reais."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from functools import partial
from playwright.sync_api import sync_playwright
import os

ARTIFACT = os.environ.get("ARTIFACT_DIR")
if ARTIFACT: Path(ARTIFACT).mkdir(parents=True, exist_ok=True)
ROOT = Path(__file__).resolve().parents[1]
server = ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=str(ROOT)))
Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{server.server_port}"
mock = '''
const user={id:"test-user",user_metadata:{nome:"Teste"}};
const farm={id:"12345678-1234-1234-1234-123456789012",user_id:user.id,player_name:"Teste",farm_name:"Quinta de teste",farm_type:"padrao",pet:"gato",avatar:{}};
const storageKey="test-server-progress";
const importedKey="test-imported-farms";
const importedProgressKey=id=>"test-imported-progress-"+id;
function getFarms(){return [farm,...JSON.parse(localStorage.getItem(importedKey)||"[]")]}
function query(table){
 let row=null,operation="read";const filters={};
 const result=()=>{
  if(table==="farms"){
   if(operation==="insert"){const candidate={...row};const rows=getFarms();if(rows.some(f=>f.id===candidate.id))return {data:null,error:{code:"23505"}};localStorage.setItem(importedKey,JSON.stringify([...rows.slice(1),candidate]));return {data:candidate,error:null}}
   const found=getFarms().filter(f=>Object.entries(filters).every(([k,v])=>f[k]===v));
   return {data:found[0]||null,error:null,rows:found};
  }
  if(table!=="farm_save_progress")return {data:null,error:{code:"TEST_UNSUPPORTED"}};
  const target=row?.farm_id||filters.farm_id;
  if(target&&target!==farm.id&&getFarms().some(f=>f.id===target)){
   const key=importedProgressKey(target),current=JSON.parse(localStorage.getItem(key)||"null");
   if(operation==="insert"){
    if(localStorage.getItem("test-fail-progress")==="yes"){localStorage.removeItem("test-fail-progress");return {data:null,error:{code:"TEST_FAIL"}}}
    if(current)return {data:null,error:{code:"23505"}};
    localStorage.setItem(key,JSON.stringify(row));return {data:row,error:null};
   }
   return {data:current,error:null};
  }
  let record=JSON.parse(localStorage.getItem(storageKey)||"null")||{state:{},updated_at:"2026-12-21T00:00:00Z",farm_id:farm.id,user_id:user.id};
  if(operation==="insert")return {data:null,error:{code:"23505"}};
  if(!Object.entries(filters).every(([k,v])=>record[k]===v))return {data:null,error:null};
  if(operation==="update"){record={...record,...row};localStorage.setItem(storageKey,JSON.stringify(record))}
  return {data:record,error:null};
 };
 const q={select(){return q},eq(k,v){filters[k]=v;return q},order(){return q},update(v){row=v;operation="update";return q},insert(v){row=v;operation="insert";return q},
 async maybeSingle(){return result()},async single(){return result()},then(resolve,reject){const r=result();return Promise.resolve(table==="farms"?{data:r.rows||(r.data?[r.data]:[]),error:r.error}:r).then(resolve,reject)}};
 return q;
}
export const supabase={auth:{getUser:async()=>({data:{user},error:null}),getSession:async()=>({data:{session:null},error:null}),signInWithPassword:async()=>({error:{code:'invalid_credentials'}}),signOut:async()=>({error:null}),onAuthStateChange(){return {data:{subscription:{unsubscribe(){}}}}}},from:query};
'''
tabs = ["inicio","perfil","centro","perfeicao","relacionamentos","ilha","recados","pesca","receitas","fabricacao","calendario","museu","canais"]
try:
 with sync_playwright() as p:
  engine = os.environ.get("BROWSER_ENGINE","chromium")
  executable = os.environ.get("CHROMIUM_BIN")
  browser = p.webkit.launch(headless=True) if engine=="webkit" else p.chromium.launch(executable_path=executable, headless=True, args=["--no-sandbox"])
  context = browser.new_context(viewport={"width": 1280, "height": 850}, service_workers="block")
  page = context.new_page()
  errors = []
  page.on("pageerror", lambda e: errors.append(str(e)))
  def route(r):
   if "/js/supabase.js" in r.request.url and r.request.url.startswith(base):
    r.fulfill(content_type="application/javascript", body=mock)
   elif r.request.url.startswith(base): r.continue_()
   else: r.abort()
  page.context.route("**/*",route)
  if engine=="webkit":
   page.set_viewport_size({"width":390,"height":844})
   page.goto(base+"/index.html")
   page.locator("#site-language").select_option("en")
   assert page.locator("#aba-entrar").inner_text()=="Sign in"
   page.goto(base+"/pages/dashboard.html?farm=12345678-1234-1234-1234-123456789012#perfil")
   page.locator("#painel-dashboard").wait_for(state="visible",timeout=30000)
   assert page.locator("#perfil h1").inner_text()=="My profile"
   page.locator("#power-books").evaluate("(el)=>el.open=true")
   page.locator("#power-books-search").fill("Animal Catalogue")
   assert page.locator("#power-books .exp-card:visible").count()==1
   for tab in tabs:
    page.evaluate("(tab)=>location.hash=tab",tab)
    page.locator("#"+tab).wait_for(state="visible")
    dims=page.evaluate("({w:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth})")
    assert dims["scroll"]<=dims["w"]+2,(tab,dims)
   assert not errors,errors
   print("OK: WebKit móvel simulado, login, tradução, busca e 13 abas responsivas.")
   browser.close()
   raise SystemExit(0)
  # Localização das telas reais com autenticação simulada; não envia credenciais.
  page.goto(base+"/index.html")
  page.locator("#site-language").select_option("en")
  assert page.locator("#aba-entrar").inner_text()=="Sign in"
  assert page.locator("#form-login h2").inner_text()=="Welcome, farmer!"
  assert page.locator("#senha").get_attribute("placeholder")=="Your password"
  page.locator("#email").fill("fictitious@example.invalid")
  page.locator("#senha").fill("not-a-real-password")
  page.locator("[data-alvo=senha]").click()
  assert page.locator("[data-alvo=senha]").get_attribute("aria-pressed")=="true"
  assert page.locator("[data-alvo=senha]").get_attribute("aria-label")=="Hide password"
  page.locator("#form-login button[type=submit]").click()
  page.get_by_text("Incorrect email or password.",exact=True).wait_for()
  page.locator("#site-language").select_option("pt")
  assert page.locator("#mensagem").inner_text()=="E-mail ou senha incorretos."
  assert page.locator("#email").input_value()=="fictitious@example.invalid"
  page.locator("#site-language").select_option("en")
  page.locator("#aba-cadastrar").click()
  assert page.locator("#aba-cadastrar").get_attribute("aria-pressed")=="true"
  assert page.locator("#texto-google").inner_text()=="Sign up with Google"
  page.goto(base+"/pages/fazendas.html")
  page.locator(".farm-option").first.wait_for()
  assert page.locator("h1").inner_text()=="My farms"
  assert page.locator(".farm-option h2").inner_text()=="Quinta de teste"
  assert "Standard · Cat" in page.locator(".farm-option small").inner_text()
  page.goto(base+"/pages/fazenda.html")
  page.locator("#form-fazenda").wait_for(state="visible")
  assert page.locator("#titulo-criacao").inner_text()=="Create a new farm"
  assert page.locator("#animal-favorito option[value=gato]").inner_text()=="Cat"
  page.locator("#nome-fazendeiro").fill("Gato")
  assert page.locator("#nome-preview").inner_text()=="Gato"
  page.locator("#site-language").select_option("pt")
  assert page.locator("#nome-fazendeiro").input_value()=="Gato"
  assert page.locator("#nome-preview").inner_text()=="Gato"
  assert page.locator("#titulo-criacao").inner_text()=="Crie uma nova fazenda"
  print("OK: login, seleção de idioma persistente, editor, nomes do jogador preservados e rótulos acessíveis")
  page.locator("#farm-save-file").set_input_files(str(ROOT/"tests/save-fixture.xml"))
  page.locator("#farm-import-preview").wait_for(state="visible")
  page.set_viewport_size({"width":320,"height":850})
  dims=page.evaluate("({w:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth})")
  assert dims["scroll"]<=dims["w"]+2,dims
  if ARTIFACT: page.screenshot(path=str(Path(ARTIFACT)/"importar-fazenda-320.png"),full_page=False)
  page.set_viewport_size({"width":1280,"height":850})
  assert page.locator("#nome-fazenda").input_value()=="Quinta de teste"
  assert page.locator("#tipo-fazenda").input_value()=="prado"
  assert page.locator("#nome-pet").input_value()=="Lua"
  assert page.locator("#pelagem-animal").input_value()=="4"
  assert page.locator("#corCabelo").input_value()=="#214263"
  page.locator("#pets-importados").select_option("1")
  assert page.locator("#animal-favorito").input_value()=="cachorro"
  assert page.locator("#nome-pet").input_value()=="Sol"
  page.locator("#cancel-farm-import").click()
  assert page.locator("#nome-fazendeiro").input_value()=="Gato"
  page.locator("#farm-save-file").set_input_files(str(ROOT/"tests/save-fixture.xml"))
  page.locator("#farm-import-preview").wait_for(state="visible")
  page.evaluate("localStorage.setItem('test-fail-progress','yes')")
  page.locator("#salvar-fazenda").click()
  page.get_by_text("Fazenda criada, mas o progresso ainda não foi confirmado.",exact=False).wait_for()
  assert page.evaluate("JSON.parse(localStorage.getItem('test-imported-farms')).length")==1
  page.locator("#salvar-fazenda").click()
  page.wait_for_url("**/pages/dashboard.html?**")
  page.locator("#painel-dashboard").wait_for(state="visible")
  page.evaluate("location.hash='perfil'")
  page.locator("#perfil").wait_for(state="visible")
  assert page.locator("#perfil-pet-name").inner_text()=="Lua"
  assert "Sol" in page.locator("#perfil-pets-list").inner_text()
  assert page.evaluate("JSON.parse(localStorage.getItem('test-imported-farms')).length")==1
  assert page.evaluate("JSON.parse(localStorage.getItem('test-imported-progress-'+JSON.parse(localStorage.getItem('test-imported-farms'))[0].id)).state.skills.levels.cultivo")==10
  print("OK: importar nova fazenda, prévia de cores e pets, cancelar, salvar, repetir após falha sem duplicar e recuperar progresso.")

  page.goto(base+"/pages/dashboard.html?farm=12345678-1234-1234-1234-123456789012#inicio")
  try:
   page.locator("#painel-dashboard").wait_for(state="visible",timeout=30000)
  except Exception:
   print("Erros JS:", errors, "URL:", page.url)
   if ARTIFACT: page.screenshot(path=str(Path(ARTIFACT)/"falha-inicial.png"))
   raise
  page.locator("#nav-language").select_option("en")
  assert page.locator("#perfil h1").inner_text()=="My profile"
  page.locator("[data-tab=canais]").click()
  page.locator("#canais").wait_for(state="visible")
  assert page.locator("#canais h1").inner_text()=="Channels"
  assert page.locator("#channels-pt").inner_text()=="Portuguese-language channels"
  assert page.locator("#channels-en").inner_text()=="English-language channels"
  assert page.locator("[data-tab=canais]").get_attribute("aria-current")=="page"
  links=page.locator("#canais .channel-link").evaluate_all("(links)=>links.map(a=>({href:a.href,target:a.target,rel:a.rel,text:a.innerText,aria:a.getAttribute('aria-label')}))")
  assert {l["href"] for l in links}=={"https://www.youtube.com/@eduanttunes","https://www.youtube.com/@dicasstardewvalley","https://www.youtube.com/@wendyjr_","https://www.youtube.com/channel/UCHcGF97GA3W3k72jangweOg","https://www.youtube.com/channel/UC-PhFNesHQQUYE56H0TQMDQ","https://www.youtube.com/@ezlilyy"} and len(links)==6
  assert all(l["target"]=="_blank" and {"noopener","noreferrer"}<=set(l["rel"].split()) and "View YouTube channel" in l["text"] and l["aria"].startswith("Open ") for l in links)
  assert page.locator("footer a[href='https://github.com/Rayssa-py']").inner_text()=="Rayssa-py"
  assert page.evaluate("""async()=>{const html=await(await fetch('../privacidade.html')).text();const doc=new DOMParser().parseFromString(html,'text/html');return [...doc.querySelectorAll('a')].some(a=>a.getAttribute('href')==='https://github.com/Rayssa-py' && a.textContent==='Rayssa-py')}""")
  page.locator("#nav-language").select_option("pt")
  assert page.locator("#canais h1").inner_text()=="Canais"
  assert page.locator("#channels-pt").inner_text()=="Canais em português"
  assert page.locator("#canais .channel-link").first.inner_text()=="Ver canal no YouTube ↗"
  page.locator("#nav-language").select_option("en")
  print("OK: seis canais, links seguros, traduções e créditos da desenvolvedora")
  assert page.locator("#save-status").inner_text()=="✓ Progress synchronized"
  assert page.locator("#pesca-items [data-pt='Baiacu']").inner_text()=="Pufferfish"
  assert page.locator("#museu-items [data-pt='Pergaminho dos Anões I']").inner_text()=="Dwarf Scroll I"
  # Reprodução da ficha mostrada pela desenvolvedora: não apenas o título, mas o conteúdo.
  page.evaluate("location.hash='fabricacao'")
  page.locator("#fabricacao").wait_for(state="visible")
  page.locator("#fabricacao-search").fill("Monster Musk")
  page.get_by_role("button",name="Monster Musk",exact=True).click()
  dialog=page.locator("#collection-dialog")
  assert dialog.is_visible()
  for expected in ["Consumables","Wizard (Special Order)","Required in-game materials","30 × Bat Wing","Bats in the Mines.","30 × Slime","Drops from slimes in the Mines, Secret Woods and other locations."]:
   assert expected in dialog.inner_text(),expected
  assert "Materiais necessários no jogo" not in dialog.inner_text()
  page.keyboard.press("Escape")
  page.locator("#fabricacao-search").fill("Bat Wing")
  assert page.locator("#fabricacao-items .guide-card:visible").count()>0
  page.evaluate("location.hash='pesca'")
  page.locator("#pesca").wait_for(state="visible")
  page.locator("#pesca-search").fill("Pufferfish")
  page.get_by_role("button",name="Pufferfish",exact=True).click()
  assert "Ocean; Ginger Island waters" in page.locator("#guide-dialog").inner_text()
  assert "Summer" in page.locator("#guide-dialog").inner_text()
  page.keyboard.press("Escape")
  page.locator("#pesca-search").fill("")
  page.evaluate("location.hash='receitas'")
  page.locator("#receitas").wait_for(state="visible")
  page.locator("#receitas-search").fill("Fried Egg")
  page.get_by_role("button",name="Fried Egg",exact=True).click()
  assert "Egg" in page.locator("#guide-dialog").inner_text()
  assert "Upgraded Farmhouse" in page.locator("#guide-dialog").inner_text()
  page.keyboard.press("Escape")
  page.evaluate("location.hash='museu'")
  page.locator("#museu").wait_for(state="visible")
  page.locator("#museu-search").fill("Dwarf Scroll I")
  page.get_by_role("button",name="Dwarf Scroll I",exact=True).click()
  assert "Artifact" in page.locator("#collection-dialog").inner_text()
  assert "Mine floors 1–20" in page.locator("#collection-dialog").inner_text()
  page.keyboard.press("Escape")
  page.locator("#museu-search").fill("")
  print("OK: conteúdo em inglês nas fichas de fabricação, pesca, receitas e museu")
  page.evaluate("location.hash='ilha'")
  page.locator("#ilha").wait_for(state="visible")
  page.locator("#ilha-map button[data-region='general']").click()
  page.locator("#ilha-search").fill("golden coconut")
  assert page.locator("#ilha-items .walnut-row:visible").count()==1
  assert "First golden coconut" in page.locator("#ilha-items .walnut-row:visible").inner_text()
  page.locator("#ilha-search").fill("")
  page.evaluate("location.hash='recados'")
  page.locator("#recados").wait_for(state="visible")
  page.locator("#secrets-search").fill("old photograph")
  assert page.locator("#secrets-list .secret-card:visible").count()==1
  assert "Old photograph" in page.locator("#secrets-list .secret-card:visible").inner_text()
  page.locator("#secrets-list .secret-card:visible summary").click()
  assert "visual memory of villagers" in page.locator("#secrets-list .secret-card:visible").inner_text()
  page.locator("#secrets-search").fill("")
  page.evaluate("location.hash='relacionamentos'")
  page.locator("#relacionamentos").wait_for(state="visible")
  page.locator("#villagers button",has_text="Schedules and locations").first.click()
  page.locator("#schedule-day").fill("0")
  page.locator("#schedule-day").dispatch_event("change")
  assert "Usual location" in page.locator("#schedule-home").inner_text()
  assert "Pierre's General Store" in page.locator("#schedule-home").inner_text()
  assert page.locator("#schedule-center").is_visible()
  page.keyboard.press("Escape")
  print("OK: inglês e busca nas nozes, recados e horários.")
  page.evaluate("location.hash='perfil'")
  page.locator("#perfil").wait_for(state="visible")
  page.locator("#power-books").evaluate("(el)=>el.open=true")
  page.locator("#power-books-search").fill("Animal Catalogue")
  assert page.locator("#power-books .exp-card:visible").count()==1
  book=page.locator("#power-books .exp-card:visible")
  assert "Animal Catalogue" in book.inner_text() and "Marnie's Ranch" in book.inner_text()
  page.locator("#power-books-search").fill("")
  page.locator("#power-books").evaluate("(el)=>el.open=false")
  page.evaluate("location.hash='relacionamentos'")
  page.locator("#relacionamentos").wait_for(state="visible")
  page.locator("#villager-search").fill("Abigail")
  page.locator("#villagers .gift-open:visible").first.click()
  assert "Gifts for Abigail" in page.locator("#gift-title").inner_text()
  assert "All universally loved gifts" in page.locator("#gift-rules").inner_text()
  page.locator("#gift-search").fill("Amethyst")
  assert page.locator("#gift-items .gift-item").count()==1
  page.locator("#gift-close").click()
  page.locator("#gift-dialog").wait_for(state="hidden")
  page.locator("#villager-search").fill("Harvey")
  page.locator("#villagers button:visible",has_text="Schedules and locations").first.click()
  page.locator("#schedule-season").select_option("summer")
  page.locator("#schedule-day").fill("0")
  page.locator("#schedule-day").dispatch_event("change")
  page.locator("#schedule-year").fill("1")
  page.locator("#schedule-year").dispatch_event("change")
  page.locator("#schedule-weather").select_option("green")
  assert "Green rain" in page.locator("#schedule-reference").inner_text()
  assert "Saloon" in page.locator("#schedule-body").inner_text()
  page.locator("#schedule-weather").select_option("normal")
  page.locator("#schedule-weekday").select_option("mon")
  page.locator("#schedule-scenario").select_option("resort")
  assert "Resort visit confirmed" in page.locator("#schedule-reference").inner_text()
  page.keyboard.press("Escape")
  page.locator("#villager-search").fill("")
  print("OK: livros e presentes em inglês, filtro de chuva verde e visita confirmada ao resort.")


  assert page.locator("#pesca-items input[aria-label='Caught: Pufferfish']").count()==1
  page.locator("#nav-language").select_option("pt")
  assert page.locator("#perfil h1").inner_text()=="Meu perfil"
  page.evaluate("location.hash='fabricacao'")
  page.locator("#fabricacao").wait_for(state="visible")
  page.locator("#fabricacao-search").fill("Almíscar de Monstro")
  page.locator("#fabricacao-items .guide-card:visible .guide-title").first.click()
  assert "Materiais necessários no jogo" in page.locator("#collection-dialog").inner_text()
  assert "Asa de Morcego" in page.locator("#collection-dialog").inner_text()
  page.keyboard.press("Escape")
  page.locator("#fabricacao-search").fill("")
  results=page.evaluate("""async()=>{const {readGameSave,mergeGameSave}=await import('/js/lancamento-dados.js');const {normalize}=await import('/js/progresso-dados.js');const text=await(await fetch('/tests/save-fixture.xml')).text();const data=readGameSave(text,['Abigail']);const merged=mergeGameSave(normalize(),data,normalize);let invalid=false;try{readGameSave('<SaveGame><player>',[])}catch{invalid=true}return {data,merged,invalid}}""")
  d=results["data"]; m=results["merged"]
  assert set(d["collections"]["shipping"])=={"Chirívia","Cenoura"},d
  assert set(d["collections"]["fishing"])=={"Baiacu","Gobi"},d
  assert d["collections"]["cooking"]==["Ovo Frito"]
  assert d["collections"]["crafting"]==["Baú"]
  assert d["museum"]==["Pergaminho dos Anões I"]
  assert d["bundles"]=={"summer-forage":[1]},d["bundles"]
  assert m["counts"]["walnuts"]==20 and results["invalid"]
  page.evaluate("location.hash='perfil'")
  page.locator("#data-management details").first.locator("summary").click()
  page.locator("#progress-file").set_input_files(str(ROOT/"tests/save-fixture.xml"))
  page.locator("#import-preview").wait_for(state="visible")
  assert "Remessas: 2" in page.locator("#import-preview").inner_text()
  assert "5 itens da coleção de pesca fora da meta de remessas" in page.locator("#import-preview").inner_text()
  page.get_by_text("Ver itens de pesca fora da meta de remessas",exact=True).click()
  assert page.get_by_text("Arenque (147)",exact=False).is_visible()
  page.get_by_text("Ver códigos não reconhecidos",exact=True).click()
  assert page.get_by_text("(BC)24",exact=True).is_visible()
  page.once("dialog",lambda d:d.accept())
  with page.expect_navigation(wait_until="load"):
   page.locator("#apply-import").click()
  page.locator("#painel-dashboard").wait_for(state="visible")
  state=page.evaluate("JSON.parse(localStorage.getItem('test-server-progress')).state")
  assert state["catalogs"]["shipping"]["selected"]==["Chirívia","Cenoura"]
  print("OK: DOMParser real, prévia e confirmação com persistência simulada")
  if ARTIFACT: page.screenshot(path=str(Path(ARTIFACT)/"perfil.png"),full_page=False)
  for w in [320,360,768,1280]:
   page.set_viewport_size({"width":w,"height":850})
   for tab in tabs:
    page.evaluate("(tab)=>location.hash=tab",tab)
    page.locator("#"+tab).wait_for(state="visible")
    dimensions=page.evaluate("({w:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth})")
    assert dimensions["scroll"]<=dimensions["w"]+2,(w,tab,dimensions)
   print(f"OK: {w}px, 13 abas sem rolagem horizontal")
   if ARTIFACT and w in (360,1280):
    page.evaluate("location.hash='inicio'")
    page.locator("#inicio").wait_for(state="visible")
    page.screenshot(path=str(Path(ARTIFACT)/f"inicio-{w}.png"),full_page=False)
  page.evaluate("location.hash='relacionamentos'")
  page.locator("#villagers button", has_text="Horários e locais").first.click()
  assert page.locator("#schedule-dialog").is_visible()
  assert "Abigail" in page.locator("#schedule-title").inner_text()
  page.locator("#schedule-season").select_option("spring")
  page.locator("#schedule-day").fill("4")
  page.locator("#schedule-day").dispatch_event("change")
  assert "Consulta" in page.locator("#schedule-reference").inner_text()
  page.keyboard.press("Escape")
  assert not page.locator("#schedule-dialog").is_visible()
  page.locator("#special-residents button").first.click()
  assert "Passarinha" in page.locator("#schedule-title").inner_text()
  page.keyboard.press("Escape")
  assert not errors, errors
  page.set_viewport_size({"width":360,"height":850})
  page.locator("#mobile-menu").click()
  page.locator("[data-tab=inicio]").focus()
  page.keyboard.press("Escape")
  assert page.locator("#mobile-menu").get_attribute("aria-expanded")=="false"
  assert page.locator("#mobile-menu").evaluate("(el)=>document.activeElement===el")
  page.locator("#mobile-menu").click()
  page.locator("[data-tab=pesca]").click()
  page.locator("#pesca").wait_for(state="visible")
  page.wait_for_function("document.activeElement.id==='main-content'")
  page.set_viewport_size({"width":1280,"height":850})
  print("OK: rotinas, navegação mobile por teclado, foco e ausência de erros JS")
  # Duas abas compartilham o estado simulado e a condição de versão do servidor.
  page.goto(base+"/pages/dashboard.html?farm=12345678-1234-1234-1234-123456789012#pesca")
  page.locator("#painel-dashboard").wait_for(state="visible")
  other=page.context.new_page()
  other.on("pageerror",lambda e:errors.append(str(e)))
  other.goto(page.url)
  other.locator("#painel-dashboard").wait_for(state="visible")
  page.get_by_role("checkbox",name="Capturado: Anchova",exact=True).check()
  page.wait_for_function("document.getElementById('save-status').textContent.includes('Progresso salvo')")
  other.get_by_role("checkbox",name="Capturado: Atum",exact=True).check()
  other.wait_for_function("document.getElementById('save-status').textContent.includes('Conflito')")
  other.locator("#save-conflict").wait_for(state="visible")
  assert other.locator("#conflict-export").is_enabled()
  with other.expect_download() as backup:
   other.locator("#conflict-export").click()
  assert backup.value.suggested_filename.endswith(".json")
  saved=page.evaluate("JSON.parse(localStorage.getItem('test-server-progress')).state.catalogs.fishing.selected")
  assert "Anchova" in saved and "Atum" not in saved,saved
  other.on("dialog",lambda d:d.accept())
  other.close()
  print("OK: conflito entre abas, versão antiga não sobrescreve o progresso")
  page.goto(base+"/pages/dashboard.html?farm=87654321-1234-1234-1234-123456789012#inicio")
  page.wait_for_url("**/pages/fazendas.html*")
  page.locator("#status-fazendas").wait_for(state="visible")
  assert "não tem acesso" in page.locator("#status-fazendas").inner_text()
  assert page.locator(".farm-option").count()==2
  authorized=page.locator(".farm-option").evaluate_all("(links)=>links.map(a=>new URL(a.href).searchParams.get('farm'))")
  imported_id=page.evaluate("JSON.parse(localStorage.getItem('test-imported-farms'))[0].id")
  assert set(authorized)=={"12345678-1234-1234-1234-123456789012",imported_id}
  print("OK: acesso negado no mock, retorno ao seletor sem logout")
  assert not errors,errors
  # Testa o service worker local, sem autenticação e sem dados reais.
  offline=browser.new_context(service_workers="allow")
  op=offline.new_page()
  op.goto(base+"/offline.html")
  op.evaluate("async()=>{await navigator.serviceWorker.register('/sw.js');await navigator.serviceWorker.ready}")
  op.wait_for_function("!!navigator.serviceWorker.controller")
  offline.set_offline(True)
  op.goto(base+"/pages/dashboard.html",wait_until="domcontentloaded")
  assert op.locator("h1").inner_text()=="Sem conexão"
  assert op.locator("#painel-dashboard").count()==0
  offline.set_offline(False)
  op.goto(base+"/offline.html")
  offline.close()
  print("OK: página pública de contingência offline, sem dashboard privado")
  browser.close()
finally:
 server.shutdown()
