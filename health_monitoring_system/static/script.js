function checkHealth() {

    let name = document.getElementById("name").value;
    let heart = Number(document.getElementById("heart").value);
    let temp = Number(document.getElementById("temp").value);
    let spo2 = Number(document.getElementById("spo2").value);

    let result = "";
    let healthy = true;

    if (name == "") {
        document.getElementById("result").innerHTML = "⚠ Please Enter Patient Name";
        return;
    }

    // Heart Rate
if (heart > 100) {
    result += "❤️ High Heart Rate<br>";
    healthy = false;
} else if (heart < 60) {
    result += "💙 Low Heart Rate<br>";
    healthy = false;
}

// Temperature
if (temp > 100) {
    result += "🤒 High Temperature<br>";
    healthy = false;
} else if (temp < 90) {
    result += "🌡 Low Temperature<br>";
    healthy = false;
}

// SpO₂
if (spo2 > 100) {
    result += "🫁 High Oxygen Level<br>";
    healthy = false;
} else if (spo2 < 95) {
    result += "🫁 Low Oxygen Level<br>";
    healthy = false;
}


    // Final Status
    if (healthy) {
        result += "<br><b style='color:green;'>✅ Patient is Healthy</b>";
    } else {
        result += "<br><b style='color:red;'>❌ Patient is Unhealthy</b>";
    }

    document.getElementById("result").innerHTML = result;
}