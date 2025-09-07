from flask import Blueprint, jsonify, request 
from .models import Gene, db

gene_bp = Blueprint('gene', __name__)  # ✅ Renamed from gene_blueprint

@gene_bp.route('/', methods=['GET'])
def get_genes():
    return jsonify([g.to_dict() for g in Gene.query.all()])

@gene_bp.route('/<int:gene_id>', methods=['GET'])
def get_gene(gene_id):
    gene = Gene.query.get(gene_id)
    return jsonify(gene.to_dict() if gene else {})

@gene_bp.route('/add', methods=['POST'])
def add_gene():
    data = request.json
    gene = Gene(
        species=data['species'],
        name=data['name'],
        sequence=data['sequence'],
        traits=",".join(data.get("traits", []))
    )
    db.session.add(gene)
    db.session.commit()
    return jsonify(gene.to_dict()), 201
