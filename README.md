<div align="center">
  <h1>🛡️ Keylogger Detection System</h1>
  <p><i>A Hybrid Security Tool for Behavioral Threat Analysis</i></p>
</div>

---

## ⚠️ Ethical Disclaimer
> **IMPORTANT:** This software is designed strictly for **educational and defensive purposes only**. The developers assume no liability and are not responsible for any misuse or damage caused by this program. Do not use this tool on systems you do not own or have explicit permission to monitor.

---

## 📖 Overview
The **Keylogger Detection System** is a modern, modular, full-stack security application designed to actively monitor system processes, analyze potentially malicious behavior, and visually alert the user of hidden threats like spyware and keyloggers.

---

## 📸 Screenshots

<div align="center">
  <img src="assets/dashboard.png" alt="Main Dashboard Dashboard" width="45%">
  <img src="assets/scanning.png" alt="Live Terminal Scanning" width="45%">
  <br>
  <img src="assets/threat_detected.png" alt="Threat Detected Result" width="90%">
  <p><i>Left: Idle Dashboard | Right: Live Scanning | Bottom: Heuristic Threat Detection</i></p>
</div>

---

**How it works (Data Flow):**
1. 🐍 **Python Detects:** The Python agent gathers granular, low-level system metrics and active process behaviors using OS hooks.
2. ☕ **Java Analyzes:** A high-performance Java Spring module computes threat heuristic scores and evaluates process signatures against known malicious definitions.
3. ⚛️ **React Displays:** The user-facing React dashboard fetches the processed analytical data, rendering real-time visualized alerts and process states.

---

## ✨ Features
*   **🧠 Behavioral Detection:** Analyzes CPU spikes, execution directories, and process signatures to identify anomalous behavior instead of relying purely on static hashes.
*   **⚡ Real-Time Alerts:** Live feedback loop simulating an immediate threat-hunting scan across the entire filesystem.
*   **🧩 Modular Full-Stack Architecture:** Distinct separation of concerns across Python, Java, and React allows for scalable, highly maintainable code.
*   **🐳 Containerized Ready:** Includes automated Docker orchestration for instant multi-environment local deployment.

---

## 🏗️ Architecture

### 1. `backend-python/` (The Monitoring Agent)
*   **Tech:** Python 3.10+, Flask, `psutil`
*   **Role:** Runs close to the metal, querying the OS for active pids, process names, command-line arguments, execution paths, and dynamic CPU usage.

### 2. `analysis-java/` (The Heuristics Engine)
*   **Tech:** Java 17, Spring Boot, Maven
*   **Role:** Receives raw telemetry from Python. It runs the data through a scoring algorithm, flagging temporary-directory executions, signature impersonations (e.g., `svch0st.exe`), and suspicious CPU behavior.

### 3. `frontend-react/` (The Dashboard)
*   **Tech:** React.js, Node.js
*   **Role:** A responsive, terminal-styled interface that initiates scans, connects to the Python middleware bridge, and gracefully renders the threat lists and system logs.

---

## 🚀 Installation & Setup

You can run this project globally using Docker, or manually boot up each service. 

### 🟢 Option A: Quick Start (Recommended)
Ensure **Docker Desktop** is installed and running.
*   **Windows:** Double-click `start_services.bat`
*   **Mac/Linux:** Run `bash start_services.sh`

### 🔵 Option B: Manual Startup
If you want to run the project natively without Docker, follow these steps in **three separate terminal windows**:

#### Step 1: Start the Java Analysis Layer
```bash
cd analysis-java
# Windows
mvnw.cmd spring-boot:run
# Mac/Linux
./mvnw spring-boot:run
```
*The Java service will spin up on `localhost:8081`.*

#### Step 2: Start the Python Backend
```bash
cd backend-python
# Create a virtual environment (optional but recommended)
python -m venv venv
# Activate venv (Windows: venv\Scripts\activate | Mac/Linux: source venv/bin/activate)

pip install -r requirements.txt
python app.py
```
*The Python middleware will spin up on `localhost:5000`.*

#### Step 3: Start the React Frontend
```bash
cd frontend-react
npm install
npm start
```
*The React application will automatically open in your browser at `localhost:3000`.*

---

## 👨‍💻 Author

**Manish Kumar Choudhary**  
Lead Developer / Architect
[GitHub Profile](https://github.com/Manish-0405)

---

## 📜 License

This project is licensed under the [MIT License](LICENSE) - see the LICENSE file for details.

---
*If you found this project helpful or interesting, please consider giving it a ⭐ on GitHub!*
