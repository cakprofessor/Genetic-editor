from flask import Flask
from flask_cors import CORS
from gene_library.models import db
from gene_library.routes import gene_bp
from predictor.logic import bp as predictor_bp
from crispr.suggestor import crispr_bp
from traitlink.mapper import trait_bp
from users.routes import auth_bp
from gene_library.seeder import seed_genes
import os

app = Flask(__name__)
CORS(app)

app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///genes.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)  # ✅ THIS IS CRITICAL

# Register Blueprints
app.register_blueprint(gene_bp, url_prefix='/api/genes')
app.register_blueprint(predictor_bp, url_prefix='/api/predict')
app.register_blueprint(crispr_bp, url_prefix='/api/crispr')
app.register_blueprint(trait_bp, url_prefix='/api/traitlink')
app.register_blueprint(auth_bp, url_prefix='/api/auth')

# Seed + Run Server
with app.app_context():

    
    db.create_all()
    seed_genes()

# ...existing code...

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 10000))
    app.run(host='0.0.0.0', port=port, debug=False)