from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()  # Shared, unbound instance

class Gene(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    species = db.Column(db.String(50))
    name = db.Column(db.String(100))
    sequence = db.Column(db.Text)
    traits = db.Column(db.Text)

    def to_dict(self):
        return {
            "id": self.id,
            "species": self.species,
            "name": self.name,
            "sequence": self.sequence,
            "traits": self.traits.split(",") if self.traits else []
        }
