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
function query(table){
 let row=null,operation="read";const filters={};
 const result=()=>{
  if(table==="farms"){
   const found=Object.entries(filters).every(([k,v])=>farm[k]===v);
   return {data:found?farm:null,error:null};
  }
  if(table!=="farm_save_progress")return {data:null,error:{code:"TEST_UNSUPPORTED"}};
  let record=JSON.parse(localStorage.getItem(storageKey)||"null")||{state:{},updated_at:"2026-12-21T00:00:00Z",farm_id:farm.id,user_id:user.id};
  if(operation==="insert")return {data:null,error:{code:"23505"}};
  if(!Object.entries(filters).every(([k,v])=>record[k]===v))return {data:null,error:null};
  if(operation==="update"){record={...record,...row};localStorage.setItem(storageKey,JSON.stringify(record))}
  return {data:record,error:null};
 };
 const q={select(){return q},eq(k,v){filters[k]=v;return q},order(){return q},update(v){row=v;operation="update";return q},insert(v){row=v;operation="insert";return q},
 async maybeSingle(){return result()},async single(){return result()},then(resolve,reject){const r=result();return Promise.resolve(table==="farms"?{data:r.data?[r.data]:[],error:r.error}:r).then(resolve,reject)}};
 return q;
}
export const supabase={auth:{getUser:async()=>({data:{user},error:null}),signOut:async()=>({error:null}),onAuthStateChange(){return {data:{subscription:{unsubscribe(){}}}}}},from:query};
'''
tabs = ["inicio","perfil","centro","perfeicao","relacionamentos","ilha","recados","pesca","receitas","fabricacao","calendario","museu"]
try:
 with sync_playwright() as p:
  executable = os.environ.get("CHROMIUM_BIN")
  browser = p.chromium.launch(executable_path=executable, headless=True, args=["--no-sandbox"])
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
  page.goto(base+"/pages/dashboard.html?farm=12345678-1234-1234-1234-123456789012#inicio")
  try:
   page.locator("#painel-dashboard").wait_for(state="visible",timeout=30000)
  except Exception:
   print("Erros JS:", errors, "URL:", page.url)
   if ARTIFACT: page.screenshot(path=str(Path(ARTIFACT)/"falha-inicial.png"))
   raise
  page.locator("#nav-language").select_option("en")
  assert page.locator("#perfil h1").inner_text()=="My profile"
  assert page.locator("#pesca-items [data-pt='Baiacu']").inner_text()=="Pufferfish"
  page.locator("#nav-language").select_option("pt")
  assert page.locator("#perfil h1").inner_text()=="Meu perfil"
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
   print(f"OK: {w}px, 12 abas sem rolagem horizontal")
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
  print("OK: rotinas, diálogo por teclado e ausência de erros JS")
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
  assert page.locator(".farm-option").count()==1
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
