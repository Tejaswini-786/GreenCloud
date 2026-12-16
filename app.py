from flask import Flask, jsonify, request
from flask_cors import CORS
import sqlite3
from datetime import datetime
import os
DATABASE_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "greencloud.db")
# Initialize Flask application
app = Flask(__name__)

# Enable frontend-backend communication
CORS(app)
# GreenCloud Database Setup

# GreenCloud Database Setup

def init_db():
    conn = sqlite3.connect(DATABASE_PATH)
    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS resource_history (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            cpu REAL NOT NULL,
            memory REAL NOT NULL,
            storage REAL NOT NULL,
            energy REAL NOT NULL,
            carbon REAL NOT NULL,
            timestamp TEXT NOT NULL
        )
    """)

    conn.commit()
    conn.close()


# Initialize database when app starts
init_db()


# Save Resource History
def save_resource_history(cpu, memory, storage, energy, carbon):

    conn = sqlite3.connect(DATABASE_PATH)
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO resource_history
        (cpu, memory, storage, energy, carbon, timestamp)
        VALUES (?, ?, ?, ?, ?, ?)
    """, (
        cpu,
        memory,
        storage,
        energy,
        carbon,
        datetime.now().isoformat(timespec="seconds")
    ))

    conn.commit()
    conn.close()
# GreenCloud AI Optimization Engine


def analyze_resources(cpu, memory, storage):

    recommendations = []

    if cpu < 30:
        recommendations.append({
            "resource": "CPU",
            "status": "Underutilized",
            "recommendation": "Consider reducing CPU allocation.",
            "potential_saving": "Energy optimization opportunity",
            "insight": "Low CPU usage indicates allocated computing power may be underutilized."
        })

    if memory < 30:
        recommendations.append({
            "resource": "Memory",
            "status": "Underutilized",
            "recommendation": "Review memory allocation.",
            "insight": "Low memory usage suggests an opportunity to optimize memory allocation."
        })

    if storage > 80:
        recommendations.append({
            "resource": "Storage",
            "status": "High Usage",
            "recommendation": "Review storage capacity and remove unnecessary data.",
            "insight": "High storage utilization may require capacity planning."
        })

    if not recommendations:
        recommendations.append({
            "resource": "Cloud",
            "status": "Normal",
            "recommendation": "Cloud resources are operating within configured thresholds.",
            "insight": "Current resource utilization is within configured limits."
        })

    return recommendations
# Smart Optimization Score

def calculate_optimization_score(cpu, memory, storage):

    score = 100

    if cpu < 30:
        score -= 20
    elif cpu > 85:
        score -= 15

    if memory < 30:
        score -= 20
    elif memory > 85:
        score -= 15

    if storage > 80:
        score -= 20

    return max(0, score)
# Energy and Carbon Footprint Calculator
def calculate_environmental_impact(cpu, memory, storage):

    # Demo energy estimation formula
    energy = (cpu * 0.02) + (memory * 0.01) + (storage * 0.005)

    # Illustrative carbon emission factor
    carbon_factor = 0.7

    carbon_emissions = energy * carbon_factor

    return {
        "energy_consumption_kwh": round(energy, 2),
        "carbon_emissions_kg": round(carbon_emissions, 2),
        "calculation_type": "Estimated demo values"
    }

# Home route
@app.route('/')
def home():
    return jsonify({
        "project": "GreenCloud",
        "message": "Welcome to GreenCloud!",
        "status": "Backend is running successfully"
    })

# Health check route
@app.route('/health')
def health():
    return jsonify({
        "status": "healthy",
        "application": "GreenCloud"
    })
# Live PC Resource Monitoring

import psutil

@app.route('/api/live-monitor', methods=['GET'])
def live_monitor():

    cpu = psutil.cpu_percent(interval=1)
    memory = psutil.virtual_memory().percent
    storage = psutil.disk_usage('/').percent

    return jsonify({
        "cpu": cpu,
        "memory": memory,
        "storage": storage
    })
# AI Optimization API

@app.route('/api/optimize', methods=['GET'])
def optimize():

    cpu = float(request.args.get('cpu', 50))
    memory = float(request.args.get('memory', 50))
    storage = float(request.args.get('storage', 50))

    recommendations = analyze_resources(cpu, memory, storage)

    impact = calculate_environmental_impact(cpu, memory, storage)
    score = calculate_optimization_score(cpu, memory, storage)

    if request.args.get("save_history", "false").lower() == "true":
         save_resource_history(
            cpu,
            memory,
            storage,
            impact["energy_consumption_kwh"],
            impact["carbon_emissions_kg"]
        )

    return jsonify({
        "project": "GreenCloud",
        "analysis": "Completed",
        "optimization_score": score,
        "input_metrics": {
            "cpu": cpu,
            "memory": memory,
            "storage": storage
        },
        "recommendations": recommendations
    })
# Resource History API

@app.route('/api/history', methods=['GET'])
def get_history():

    conn = sqlite3.connect(DATABASE_PATH)
    conn.row_factory = sqlite3.Row

    cursor = conn.cursor()

    cursor.execute("""
        SELECT * FROM resource_history
        ORDER BY id DESC
        LIMIT 50
    """)

    history = [dict(row) for row in cursor.fetchall()]

    conn.close()

    return jsonify({
        "project": "GreenCloud",
        "history": history
    })
# Environmental Impact API

@app.route('/api/environment', methods=['GET'])
def environment():

    cpu = float(request.args.get('cpu', 20))
    memory = float(request.args.get('memory', 25))
    storage = float(request.args.get('storage', 90))

    impact = calculate_environmental_impact(cpu, memory, storage)

    return jsonify({
        "project": "GreenCloud",
        "environmental_impact": impact
    })

# Run server

if __name__ == '__main__':
    init_db()
    app.run(debug=True)