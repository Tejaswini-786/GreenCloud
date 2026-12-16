# 🌱 GreenCloud
### AI-Powered Sustainable Cloud Resource Optimization Platform
![GreenCloud Dashboard](screenshots/dashboard.png)

GreenCloud is a sustainable cloud resource monitoring and optimization platform designed to analyze resource utilization, identify inefficient resource usage, and provide optimization recommendations while estimating energy consumption and carbon emissions.

The platform combines resource analytics with sustainability insights to encourage efficient resource management.

---

## 🚀 Project Overview

GreenCloud helps users monitor system resources such as CPU, memory, and storage.

It provides resource utilization analysis, optimization recommendations, historical usage visualization, and estimated environmental impact.

## ✨ Key Features

- 📊 **Live Resource Monitoring** – Monitor CPU, memory, and storage utilization of the local system.
- ⚡ **Resource Optimization** – Analyze resource usage and generate optimization recommendations.
- 🌿 **Sustainability Analytics** – Estimate energy consumption and carbon emissions.
- 📈 **Interactive Dashboard** – Visualize resource utilization through interactive charts.
- 📜 **Historical Tracking** – Store and visualize previous resource optimization records.
- 🎯 **Optimization Score** – Calculate a resource optimization score based on utilization thresholds.
- 🔔 **Smart Alerts** – Highlight high resource utilization.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Python | Backend development |
| Flask | REST API |
| SQLite | Historical data storage |
| Recharts | Data visualization |
| CSS | UI design and styling |
| Psutil | System resource monitoring |
| Lucide React | Icons |

## 🏗️ Project Architecture

**Frontend:** React.js dashboard

**Backend:** Python Flask API

**Database:** SQLite

**Monitoring:** Psutil

**Data Visualization:** Recharts

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/Tejaswini-786/GreenCloud.git
```

### 2. Navigate to the project folder

```bash
cd GreenCloud
```

### 3. Create a Python virtual environment

```bash
python -m venv venv
```

### 4. Activate the environment

Windows:

```bash
venv\Scripts\activate
```

### 5. Install Python dependencies

```bash
pip install -r requirements.txt
```

### 6. Start the Flask backend

```bash
python app.py
```

### 7. Open a new terminal and navigate to frontend

```bash
cd frontend
```

### 8. Install frontend dependencies

```bash
npm install
```

### 9. Start the React development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to access GreenCloud.

## 📊 Working of GreenCloud

1. Collects local system resource utilization data.
2. Analyzes CPU, memory, and storage usage.
3. Generates rule-based optimization recommendations.
4. Estimates energy consumption and carbon emissions.
5. Stores selected optimization records in SQLite.
6. Displays analytics through an interactive dashboard.

## 🌍 Sustainability Focus

GreenCloud aims to promote resource efficiency by identifying underutilized and heavily utilized resources.

It provides illustrative energy and carbon emission estimates to demonstrate the environmental impact of resource usage.

**Note:** Environmental values are estimates, not actual hardware power measurements. The current monitoring implementation monitors the local computer rather than a connected cloud provider.

## 🔮 Future Scope

- Integration with AWS and Microsoft Azure.
- Advanced AI/ML-based resource prediction.
- Real-time cloud infrastructure monitoring.
- More advanced energy optimization algorithms.
- Enhanced sustainability reporting.

## 👩‍💻 Developer

**Tejaswini Jagtap**

Computer Science Engineering Student

GitHub: https://github.com/Tejaswini-786

---

⭐ If you find this project interesting, consider giving it a star!