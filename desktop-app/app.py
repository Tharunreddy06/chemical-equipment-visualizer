import sys
import requests
from PyQt5.QtWidgets import (
    QApplication, QWidget, QPushButton, QFileDialog,
    QVBoxLayout, QLabel, QFrame, QDialog,
    QTableWidget, QTableWidgetItem
)
from PyQt5.QtCore import Qt

from matplotlib.backends.backend_qt5agg import FigureCanvasQTAgg as FigureCanvas
from matplotlib.figure import Figure


class App(QWidget):
    def __init__(self):
        super().__init__()

        self.setWindowTitle("Chemical Equipment Visualizer")
        self.setGeometry(450, 120, 900, 650)
        self.setStyleSheet("background-color: #f4f6f9;")

        main_layout = QVBoxLayout()

        # ---------- HEADER ----------
        header = QLabel("WEB APPLICATION")
        header.setAlignment(Qt.AlignCenter)
        header.setStyleSheet("""
            font-size: 22px;
            font-weight: bold;
            letter-spacing: 2px;
            color: #2c3e50;
            margin-top: 10px;
        """)
        main_layout.addWidget(header)

        title = QLabel("⚗ Chemical Equipment Visualizer")
        title.setAlignment(Qt.AlignCenter)
        title.setStyleSheet("""
            font-size: 18px;
            font-weight: bold;
            color: #34495e;
        """)
        main_layout.addWidget(title)

        # ---------- UPLOAD BUTTON ----------
        btn = QPushButton("📁 Upload CSV")
        btn.setCursor(Qt.PointingHandCursor)
        btn.setStyleSheet("""
            QPushButton {
                background-color: #3498db;
                color: white;
                font-size: 16px;
                padding: 12px;
                border-radius: 8px;
                max-width: 220px;
                margin: 15px auto;
            }
            QPushButton:hover {
                background-color: #2980b9;
            }
        """)
        btn.clicked.connect(self.upload)
        main_layout.addWidget(btn, alignment=Qt.AlignCenter)

        # ---------- HISTORY BUTTON ----------
        history_btn = QPushButton("📜 Check Upload History")
        history_btn.setCursor(Qt.PointingHandCursor)
        history_btn.setStyleSheet("""
            QPushButton {
                background-color: #6c757d;
                color: white;
                padding: 10px;
                border-radius: 6px;
                margin-bottom: 10px;
            }
            QPushButton:hover {
                background-color: #5a6268;
            }
        """)
        history_btn.clicked.connect(self.show_history)
        main_layout.addWidget(history_btn, alignment=Qt.AlignCenter)

        # ---------- CHART CARD ----------
        self.card = QFrame()
        self.card.setStyleSheet("""
            QFrame {
                background: #eef3f8;
                border-radius: 12px;
                padding: 15px;
            }
        """)

        card_layout = QVBoxLayout()
        self.canvas = FigureCanvas(Figure(figsize=(8,4)))
        card_layout.addWidget(self.canvas)
        self.card.setLayout(card_layout)
        main_layout.addWidget(self.card)

        # ---------- FOOTER ----------
        footer = QLabel("Developed by Thurupu Tharun")
        footer.setAlignment(Qt.AlignCenter)
        footer.setStyleSheet("""
            font-size: 12px;
            color: gray;
            margin: 10px;
        """)
        main_layout.addWidget(footer)

        self.setLayout(main_layout)

    # ---------- UPLOAD ----------
    def upload(self):
        file, _ = QFileDialog.getOpenFileName(
            self, "Open CSV", "", "CSV Files (*.csv)"
        )

        if file:
            try:
                res = requests.post(
                    "http://127.0.0.1:8000/api/upload/",
                    files={"file": open(file, "rb")}
                )
                self.plot_charts(res.json())
            except Exception as e:
                print("Upload failed:", e)

    # ---------- HISTORY (TABLE VIEW) ----------
    def show_history(self):
        try:
            res = requests.get("http://127.0.0.1:8000/api/history/")
            data = res.json()

            dialog = QDialog(self)
            dialog.setWindowTitle("Upload History")
            dialog.setGeometry(500, 200, 700, 300)

            layout = QVBoxLayout(dialog)

            table = QTableWidget()
            table.setColumnCount(5)
            table.setHorizontalHeaderLabels([
                "Filename",
                "Uploaded At",
                "Avg Flowrate",
                "Avg Pressure",
                "Avg Temperature"
            ])

            table.setRowCount(len(data))

            for row, item in enumerate(data):
                table.setItem(row, 0, QTableWidgetItem(item["filename"]))
                table.setItem(row, 1, QTableWidgetItem(item["uploaded_at"]))
                table.setItem(row, 2, QTableWidgetItem(str(item["avg_flowrate"])))
                table.setItem(row, 3, QTableWidgetItem(str(item["avg_pressure"])))
                table.setItem(row, 4, QTableWidgetItem(str(item["avg_temperature"])))

            table.resizeColumnsToContents()
            layout.addWidget(table)

            dialog.exec_()

        except Exception as e:
            print("History fetch failed:", e)

    # ---------- PLOT ----------
    def plot_charts(self, data):
        self.canvas.figure.clear()

        ax1 = self.canvas.figure.add_subplot(121)
        ax2 = self.canvas.figure.add_subplot(122)

        ax1.pie(
            data["type_distribution"].values(),
            labels=data["type_distribution"].keys(),
            autopct="%1.1f%%"
        )
        ax1.set_title("Type Distribution")

        labels = []
        values = []

        metrics = [
            ("Flowrate", data.get("avg_flowrate")),
            ("Pressure", data.get("avg_pressure")),
            ("Temperature", data.get("avg_temperature")),
            ("Efficiency", data.get("avg_efficiency")),
            ("Energy", data.get("avg_energy")),
            ("RunningHours", data.get("avg_running_hours")),
        ]

        for label, val in metrics:
            if val is not None:
                labels.append(label)
                values.append(val)

        ax2.bar(labels, values, color="#3498db")
        ax2.set_title("Average Parameters")

        self.canvas.draw()


app = QApplication(sys.argv)
window = App()
window.show()
sys.exit(app.exec_())
