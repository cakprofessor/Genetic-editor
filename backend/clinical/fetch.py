import requests
from functools import lru_cache
from typing import List, Dict

MV_URL = "https://myvariant.info/v1/variant/"

@lru_cache(maxsize=1024)
def fetch_variant(rsid: str) -> Dict:
    """Return MyVariant.info document for a single RSID."""
    r = requests.get(f"{MV_URL}{rsid}", params={"fields": "clinvar,dbsnp,gnomad"})
    r.raise_for_status()
    return r.json()

def clinical_summary(rsids: List[str]) -> List[Dict]:
    """Translate raw MV docs into a tidy list for the UI."""
    summaries = []
    for rs in rsids:
        doc = fetch_variant(rs)
        clin = doc.get("clinvar", {})
        summaries.append({
            "rsid":       rs,
            "trait":      clin.get("trait", "—"),
            "signif":     clin.get("clinical_significance", "—"),
            "allele_freq": doc.get("gnomad", {}).get("af", "—"),
            "last_eval":  clin.get("last_evaluated", "—")
        })
    return summaries
