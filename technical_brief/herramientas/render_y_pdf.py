import pathlib
import urllib.request

base = pathlib.Path("/home/juanc/proovian/apps/AgendaPets/technical_brief")

def render(folder):
    for puml in sorted((base / folder).glob("*.puml")):
        text = puml.read_text(encoding="utf-8")
        req = urllib.request.Request(
            "https://kroki.io/plantuml/png",
            data=text.encode("utf-8"),
            headers={"Content-Type": "text/plain", "User-Agent": "Mozilla/5.0", "Accept": "image/png"},
            method="POST",
        )
        with urllib.request.urlopen(req, timeout=90) as res:
            data = res.read()
        dest = puml.with_suffix(".png")
        dest.write_bytes(data)
        print(folder, dest.name, len(data))

render("public")
render("private")

html = (base / "public" / "informe_tecnico_agendapets.html").read_text(encoding="utf-8")
html = html.replace("<h1>AgendaPets</h1>", "<h1>AgendaPets</h1>\n  <p><strong>Uso privado. No publicar.</strong></p>", 1)
pairs = [
    ("sitio-xxxx", "Firebase, sitios agendapets y agenda-pets"),
    ("api-xxxx", "https://api-agendapets.proovian.dpdns.org"),
    ("tunel-xxxx", "proovian-home"),
    ("zona-xxxx", "proovian.dpdns.org"),
    ("red-xxxx", "proovian_edge"),
    ("contenedor-xxxx", "agendapets-api"),
    ("puerto-x", "8080"),
]
for a, b in pairs:
    html = html.replace(a, b)
extra = (
    "<p>Rutas reales del túnel proovian-home: "
    "api-agendapets.proovian.dpdns.org → agendapets-api:8080; "
    "api-miayudatics.proovian.dpdns.org → miayudatics-api:8000; "
    "api-medic-auditor.proovian.dpdns.org → medic-auditor-api:8000; "
    "api-retailmind.proovian.dpdns.org → retailmind-api:8000. "
    "Prueba local: 127.0.0.1:8080. Base: Neon, proyecto AgendaPets. "
    "Imagen: agendapets-api:prod-local. Runner: agenda-pets-pc.</p>"
)
html = html.replace("</body>", extra + "\n</body>")
(base / "private" / "informe_tecnico_agendapets.html").write_text(html, encoding="utf-8")
print("private html", "api-agendapets" in html)
