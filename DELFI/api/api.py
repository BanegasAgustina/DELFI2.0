import sys
import json
import time
from urllib.parse import urlencode
from bs4 import BeautifulSoup
from selenium import webdriver
from selenium.webdriver.chrome.options import Options

# Obtener argumentos
def obtener_argumentos():
    return {
        "personas": sys.argv[1] if len(sys.argv) > 1 else "",
        "presupuesto": sys.argv[2] if len(sys.argv) > 2 else "",
        "balcon": sys.argv[3] if len(sys.argv) > 3 else "",
        "nuevo": sys.argv[4] if len(sys.argv) > 4 else "",
        "mascotas": sys.argv[5] if len(sys.argv) > 5 else "",
        "cochera": sys.argv[6] if len(sys.argv) > 6 else "",
        "ascensor": sys.argv[7] if len(sys.argv) > 7 else ""
    }

# Construir URL
def construir_url(args):
    base_url = "https://www.ledesmapropiedades.com/Buscar"
    parametros = {
        "operation": "1",
        "rooms": args["personas"],
        "max-price": args["presupuesto"],
        "currency": "USD",
        "o": "2,2",
        "1": "1"
    }

    tags = []
    if args["balcon"]: tags.append("1547")
    if args["nuevo"]: tags.append("1544")
    if tags:
        parametros["tags"] = ",".join(tags)

    query_string = urlencode({k: v for k, v in parametros.items() if v})
    return f"{base_url}?{query_string}"

# Scraping con Selenium
def obtener_datos(url):
    opciones = Options()
    opciones.add_argument("--headless")
    opciones.add_argument("--disable-gpu")
    opciones.add_argument("--no-sandbox")
    opciones.add_argument("--window-size=1920x1080")

    driver = webdriver.Chrome(options=opciones)
    driver.get(url)
    time.sleep(4)  # tiempo para que cargue el JS

    html = driver.page_source
    soup = BeautifulSoup(html, "html.parser")
    driver.quit()

    departamentos = []
    propiedades = soup.select("li[prop-id]")

    for idx, item in enumerate(propiedades, start=1):
        try:
            titulo = item.select_one(".prop-desc-tipo-ub").get_text(strip=True)
            direccion = item.select_one(".prop-desc-dir").get_text(strip=True)
            precio = item.select_one(".prop-valor-nro").get_text(strip=True).split("\n")[0]
            ambientes = item.select_one(".prop-data2 > div").get_text(strip=True)
            metros = item.select_one(".prop-data > div").get_text(strip=True)
            imagen = item.select_one("img.dest-img")["src"]
            link = item.select_one("a")["href"]
            url_detalle = "https://www.ledesmapropiedades.com" + link

            departamentos.append({
                "id": idx,
                "titulo": titulo,
                "direccion": direccion,
                "precio": precio,
                "ambientes": ambientes,
                "metros": metros,
                "imagen": imagen,
                "detalle_url": url_detalle
            })
        except Exception as e:
            continue  # Ignorar errores individuales

    with open("public/js/departamentos.json", "w", encoding="utf-8") as f:
        json.dump({ "departamentos": departamentos }, f, indent=2, ensure_ascii=False)

if __name__ == "__main__":
    args = obtener_argumentos()
    url = construir_url(args)
    obtener_datos(url)
