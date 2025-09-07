# Path: backend/crispr/suggestor.py
from flask import Blueprint, request, jsonify
import re

crispr_bp = Blueprint("crispr", __name__)

def _revcomp(seq: str) -> str:
    comp = str.maketrans("ATCGatcg", "TAGCtagc")
    return seq.translate(comp)[::-1]

def _gc_percent(seq: str) -> float:
    s = seq.upper()
    gc = s.count("G") + s.count("C")
    return (gc / len(s)) * 100 if s else 0.0

def _has_homopolymer(seq: str, run: int = 5) -> bool:
    return bool(re.search(rf"(A{{{run},}}|T{{{run},}}|C{{{run},}}|G{{{run},}})", seq, re.I))

def _scan_spcas9(sequence: str):
    seq = re.sub(r"[^ACGTacgt]", "", sequence).upper()
    if len(seq) < 23:
        return []
    cands = []

    # + strand: 20nt followed by NGG
    for m in re.finditer(r"([ACGT]{20})(?=GG)", seq):
        guide = m.group(1)
        start = m.start(1)
        pam = seq[start + 20:start + 22]
        cands.append({
            "guide_seq": guide,
            "pam": pam,
            "start": start,
            "end": start + 22,
            "strand": "+",
            "gc_percent": round(_gc_percent(guide), 1),
            "homopolymer": _has_homopolymer(guide),
        })

    # - strand: scan reverse complement, then map back
    rc = _revcomp(seq)
    for m in re.finditer(r"([ACGT]{20})(?=GG)", rc):
        guide_rc = m.group(1)
        rc_start = m.start(1)
        start = len(seq) - (rc_start + 20)
        pam = seq[start + 20:start + 22]
        cands.append({
            "guide_seq": _revcomp(guide_rc),
            "pam": pam,
            "start": start,
            "end": start + 22,
            "strand": "-",
            "gc_percent": round(_gc_percent(guide_rc), 1),
            "homopolymer": _has_homopolymer(guide_rc),
        })

    # simple score
    for c in cands:
        score = 0
        score += 10 if 40 <= c["gc_percent"] <= 60 else 0
        score += 5 if not c["homopolymer"] else 0
        c["simple_score"] = score

    return sorted(cands, key=lambda x: (-x["simple_score"], x["start"]))

@crispr_bp.route("/", methods=["POST"])
def suggest_edit():
    payload = request.get_json(silent=True) or {}
    target = payload.get("target") or payload.get("sequence") or ""
    target = (target or "").strip()
    if not target:
        return jsonify({"error": "No target DNA sequence provided"}), 400

    max_guides = payload.get("max_guides", 50)
    try:
        max_guides = int(max_guides)
    except Exception:
        max_guides = 50

    cands = _scan_spcas9(target)[:max_guides]
    return jsonify({
        "target": re.sub(r"[^ACGTacgt]", "", target),
        "method": "SpCas9 (NGG)",
        "candidate_count": len(cands),
        "candidates": cands,
    }), 200
