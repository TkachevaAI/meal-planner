from flask import Flask, jsonify, request, send_from_directory
from pathlib import Path

from planner import generate_week_plan, validate_plan

app = Flask(__name__)

# Папка с фронтендом (кладём index.html внутрь backend/static/)
STATIC_DIR = Path(__file__).parent / "static"


@app.after_request
def add_cors_headers(response):
    response.headers["Access-Control-Allow-Origin"] = "*"
    response.headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"
    response.headers["Access-Control-Allow-Headers"] = "Content-Type"
    return response


@app.route("/", methods=["GET"])
def index():
    return send_from_directory(STATIC_DIR, "index.html")


@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "ok"})


@app.route("/plan/default", methods=["GET"])
def default_plan():
    plan = generate_week_plan(
        ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"],
        ["breakfast", "lunch", "dinner"],
    )
    if not validate_plan(plan):
        return jsonify({"error": "Generated plan is invalid"}), 500
    return jsonify(plan)


@app.route("/plan", methods=["POST"])
def create_plan():
    data = request.get_json(silent=True) or {}
    days = data.get("days", ["monday", "tuesday", "wednesday", "thursday",
                              "friday", "saturday", "sunday"])
    meal_types = data.get("meal_types", ["breakfast", "lunch", "dinner"])
    plan = generate_week_plan(days, meal_types)
    if not validate_plan(plan):
        return jsonify({"error": "Generated plan is invalid"}), 500
    return jsonify(plan)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)