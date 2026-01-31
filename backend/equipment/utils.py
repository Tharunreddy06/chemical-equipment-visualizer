import pandas as pd

def analyze_csv(file):
    df = pd.read_csv(file)

    def safe_mean(col):
        return df[col].mean() if col in df.columns else None

    summary = {
        "total_equipment": len(df),

        "avg_flowrate": safe_mean("Flowrate"),
        "avg_pressure": safe_mean("Pressure"),
        "avg_temperature": safe_mean("Temperature"),

        "avg_efficiency": safe_mean("Efficiency"),
        "avg_energy": safe_mean("Energy"),
        "avg_running_hours": safe_mean("RunningHours"),

        "type_distribution": (
            df["Type"].value_counts().to_dict()
            if "Type" in df.columns else {}
        )
    }

    return summary
