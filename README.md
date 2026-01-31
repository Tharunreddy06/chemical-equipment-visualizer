# Chemical Equipment Visualizer

A full-stack **Web and Desktop application** that allows users to upload CSV files containing chemical equipment data, perform automatic analysis, visualize results using charts, and maintain a history of recent uploads.

This project was developed as part of an **internship screening task**, demonstrating skills in full-stack development, data processing, visualization, and version control.

---

## 🚀 Features

- Upload CSV files containing equipment data
- Automatic statistical analysis of uploaded data
- Interactive visualizations:
  - Pie chart for equipment type distribution
  - Bar chart for average parameters
- Stores **last 5 uploaded datasets** using SQLite
- Upload history tracking
- Clean and professional UI
- Supports:
  - 🌐 Web Application (React)
  - 🖥 Desktop Application (PyQt)

---

## 🛠 Tech Stack

### Backend
- Python
- Django
- Django REST Framework
- SQLite

### Web Frontend
- React
- Axios
- Chart.js

### Desktop Application
- PyQt5
- Matplotlib

### Version Control
- Git
- GitHub

---

## 📊 CSV File Structure

The application works with CSV files containing the following columns:

| Column Name     | Description                                  | Required |
|-----------------|----------------------------------------------|----------|
| Type            | Equipment type (Pump, Valve, Reactor, etc.) | Yes      |
| Flowrate        | Flowrate value                               | Yes      |
| Pressure        | Pressure value                               | Yes      |
| Temperature     | Temperature value                            | Yes      |
| Efficiency      | Equipment efficiency                         | Optional |
| Energy          | Energy consumption                           | Optional |
| RunningHours    | Total running hours                          | Optional |

### Example CSV Format

```csv
Type,Flowrate,Pressure,Temperature,Efficiency,Energy,RunningHours
Pump,120,6.5,110,85,50,2000
Valve,95,5.8,98,78,40,1800
Reactor,140,7.2,130,88,65,2500
