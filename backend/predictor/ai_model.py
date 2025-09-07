# Path: backend/predictor/ai_model.py
from typing import List, Dict
import requests
from clinical.fetch import clinical_summary

VEP_API = "https://rest.ensembl.org/vep/human/id"

_RISK_RANK = ["low", "moderate", "high"]
_RISK_MAP = {
    "Pathogenic": "high",
    "Likely pathogenic": "high",
    "Uncertain significance": "moderate",
    "Likely benign": "low",
    "Benign": "low",
}

def _rank(risk: str) -> int:
    return _RISK_RANK.index(risk) if risk in _RISK_RANK else 1

def predict_traits(rsids: List[str]) -> Dict:
    clinvar_rows = clinical_summary(rsids)
    vep_annotations = []
    for rsid in rsids:
        try:
            r = requests.get(f"{VEP_API}/{rsid}", headers={"Content-Type": "application/json"}, timeout=10)
            if r.status_code == 200:
                vep_annotations.append({rsid: r.json()})
        except Exception:
            continue

    overall = max(
        (_RISK_MAP.get(row.get("signif"), "moderate") for row in clinvar_rows),
        key=_rank,
        default="moderate",
    )

    return {
        "variants": clinvar_rows,
        "vep_annotations": vep_annotations,
        "overall_risk": overall,
    }
