# Path: backend/gene_library/seeder.py
from .models import Gene, db
import requests

ENSEMBL = "https://rest.ensembl.org"
HEADERS = {"Accept": "application/json", "Content-Type": "application/json"}
DEFAULT_SYMBOLS = ["BRCA1", "TP53", "CFTR", "APOE", "MTHFR", "HTT"]
MAX_SEQ = 2000  # store first 2kb to avoid huge rows

def _fetch_gene(symbol: str):
    info = requests.get(f"{ENSEMBL}/lookup/symbol/homo_sapiens/{symbol}", headers=HEADERS, timeout=10)
    info.raise_for_status()
    data = info.json()
    seq = ""
    try:
        s = requests.get(f"{ENSEMBL}/sequence/id/{data['id']}", headers=HEADERS, timeout=10)
        s.raise_for_status()
        seq = (s.json() or {}).get("seq", "")[:MAX_SEQ]
    except Exception:
        seq = ""
    return {
        "name": data.get("display_name") or symbol,
        "sequence": seq,
        "desc": (data.get("description") or "")[:500],
    }

def seed_genes(symbols=None):
    if Gene.query.first():
        return
    symbols = symbols or DEFAULT_SYMBOLS
    rows = []
    for sym in symbols:
        try:
            g = _fetch_gene(sym)
            rows.append(Gene(
                name=g["name"],
                species="human",
                sequence=g["sequence"],
                traits=g["desc"],
            ))
        except Exception:
            continue
    if rows:
        db.session.bulk_save_objects(rows)
        db.session.commit()
