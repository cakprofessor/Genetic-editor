from flask import Blueprint, request, jsonify
from http import HTTPStatus
from predictor.ai_model import predict_traits

bp = Blueprint("predictor", __name__, url_prefix="/api")

@bp.route("/predict", methods=["POST"])
def predict():
    payload = request.get_json(silent=True) or {}
    rsids = payload.get("rsids", [])
    if not isinstance(rsids, list) or not all(isinstance(r, str) for r in rsids):
        return jsonify({"error": "`rsids` must be a list of strings"}), HTTPStatus.BAD_REQUEST

    try:
        result = predict_traits(rsids)
        return jsonify(result), HTTPStatus.OK
    except Exception as exc:
        return jsonify({"error": f"Prediction failed: {exc}"}), HTTPStatus.INTERNAL_SERVER_ERROR