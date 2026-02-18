from flask import Blueprint

def init_dragdrop(app):
    """Registers blueprint in FLask

    Args:
        Flask app instance
    
    """
    dragdrop_bp = Blueprint(
        'dragdrop',
        __name__,
        template_folder='templates',
        static_folder='static',
        static_url_path='/dragdrop/static'  # URL to serve JS/CSS
    )
    app.register_blueprint(dragdrop_bp)