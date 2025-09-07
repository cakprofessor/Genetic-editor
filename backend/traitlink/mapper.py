# Path: backend/traitlink/mapper.py
from flask import Blueprint, request, jsonify
import requests

trait_bp = Blueprint("traitlink", __name__)
GWAS_BASE = "https://www.ebi.ac.uk/gwas/rest/api"

def _get(url, params=None, timeout=10):
    r = requests.get(url, params=params, timeout=timeout)
    r.raise_for_status()
    return r.json()

@trait_bp.route("/trait-to-mutation", methods=["POST"])
def trait_to_mutation():
    payload = request.get_json(silent=True) or {}
    trait = (payload.get("trait") or "").strip()
    limit = int(payload.get("limit", 50) or 50)
    if not trait:
        return jsonify({"error": "No trait provided"}), 400

    try:
        search = _get(f"{GWAS_BASE}/traits/search", params={"q": trait})
        traits = (search.get("_embedded") or {}).get("traits", []) or []
        rsids = set()
        for t in traits:
            href = ((t.get("_links") or {}).get("associations") or {}).get("href")
            if not href:
                continue
            try:
                assoc = _get(href)
                items = (assoc.get("_embedded") or {}).get("associations", []) or []
                for a in items:
                    for locus in a.get("loci", []) or []:
                        for sra in locus.get("strongestRiskAlleles") or []:
                            rs = sra.get("variant") or sra.get("rsId") or sra.get("rs_id")
                            if rs and str(rs).startswith("rs"):
                                rsids.add(str(rs))
            except Exception:
                continue

        return jsonify({
            "trait": trait,
            "predicted_mutations": sorted(rsids)[:limit]
        }), 200
    except requests.HTTPError as e:
        return jsonify({"error": f"GWAS API HTTP error: {e}"}), 502
    except Exception as e:
        return jsonify({"error": f"Lookup failed: {e}"}), 500

@trait_bp.route("/mutation-to-trait", methods=["POST"])
def mutation_to_trait():
    payload = request.get_json(silent=True) or {}
    mutation = (payload.get("mutation") or "").strip()
    limit = int(payload.get("limit", 20) or 20)
    if not mutation.lower().startswith("rs"):
        return jsonify({"error": "Please provide an RSID like rs12345"}), 400

    try:
        snp = _get(f"{GWAS_BASE}/singleNucleotidePolymorphisms/{mutation}")
        # Try both embedded + flat associations
        associations = (snp.get("_embedded") or {}).get("associations", []) or snp.get("associations", []) or []
        traits = []
        for a in associations:
            trait_obj = a.get("trait") or a.get("diseaseTrait") or {}
            name = trait_obj.get("trait") or trait_obj.get("efoTrait") or trait_obj.get("diseaseTrait")
            if name:
                traits.append(name)
        # dedupe preserve order
        seen = set()
        dedup = []
        for t in traits:
            if t not in seen:
                seen.add(t)
                dedup.append(t)
        return jsonify({"mutation": mutation, "predicted_traits": dedup[:limit]}), 200
    except requests.HTTPError as e:
        return jsonify({"error": f"GWAS API HTTP error: {e}"}), 502
    except Exception as e:
        return jsonify({"error": f"Lookup failed: {e}"}), 500
