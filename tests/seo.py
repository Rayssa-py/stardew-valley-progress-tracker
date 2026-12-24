"""Verifica os sinais públicos de SEO sem acessar contas ou serviços externos."""
from pathlib import Path
from html.parser import HTMLParser
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
BASE = "https://rayssa-py.github.io/stardew-valley-progress-tracker/"
PUBLIC = {"": "index.html", "ajuda.html": "ajuda.html", "privacidade.html": "privacidade.html", "suporte.html": "suporte.html"}
PRIVATE = ("pages/dashboard.html", "pages/fazendas.html", "pages/fazenda.html", "offline.html")

class Head(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.meta = {}
        self.canonical = []
        self.feed((ROOT / path).read_text(encoding="utf-8"))
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "meta":
            key = a.get("name", a.get("property"))
            if key:
                self.meta[key] = a.get("content", "")
        if tag == "link" and a.get("rel") == "canonical":
            self.canonical.append(a.get("href"))

tree = ET.parse(ROOT / "sitemap.xml")
urls = [n.text for n in tree.findall("{http://www.sitemaps.org/schemas/sitemap/0.9}url/{http://www.sitemaps.org/schemas/sitemap/0.9}loc")]
assert len(urls) == len(PUBLIC) and set(urls) == {BASE + p for p in PUBLIC}, urls
for suffix, path in PUBLIC.items():
    h = Head(path)
    assert h.canonical == [BASE + suffix], path
    assert h.meta.get("description"), path
    assert "noindex" not in h.meta.get("robots", ""), path
    if path in ("index.html", "ajuda.html"):
        assert h.meta.get("og:url") == BASE + suffix and h.meta.get("og:title") and h.meta.get("og:description"), path
for path in PRIVATE:
    assert "noindex" in Head(path).meta.get("robots", ""), path
print("SEO: 4 URLs públicas e 4 páginas fora do índice verificadas.")
