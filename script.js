function scale(value, mean, std) {
    return (value - mean) / std;
}

function predictRisk() {

    const studyHours =
        parseFloat(document.getElementById("studyHours").value);

    const sleepSchedules =
        parseFloat(document.getElementById("sleepSchedules").value);
    
    const classAttendance =
        parseFloat(document.getElementById("classAttendance").value);
    
    const sleepQuality =
        parseFloat(document.getElementById("sleepQuality").value);
    
    const stressLevels =
        parseFloat(document.getElementById("stressLevels").value);
    
    const socialMedia =
        parseFloat(document.getElementById("socialMedia").value);
    
    const clubParticipation =
        parseFloat(document.getElementById("clubParticipation").value);

    const ss =
        scale(
            sleepSchedules,
            6.5268027465237495,
            1.173242386319373
        );

    const sq =
        scale(
            sleepQuality,
            5.48548664939625,
            2.5943012088246524
        );

    const sl =
        scale(
            stressLevels,
            49.386527109250004,
            15.129098483146283
        );

    const cp =
        scale(
            clubParticipation,
            4.92322069098625,
            2.9580632333936947
        );

    let prediction;

    if (sq <= -0.57) {
        prediction = "🔴 HIGH";
    }
    else if (cp <= -0.98) {
        prediction = "🔴 HIGH";
    }
    else if (ss <= -1.30) {
        prediction = "🔴 HIGH";
    }
    else if (ss <= 0.03) {

        if (sl <= 1.66) {

            if (sl <= -1.88) {

                if (sl <= -1.93) {
                    prediction = "🟡 MODERATE";
                }
                else {
                    prediction = "🟢 LOW";
                }

            }
            else {
                prediction = "🟡 MODERATE";
            }

        }
        else {
            prediction = "🔴 HIGH";
        }

    }
    else {

        if (sq <= 0.22) {

            if (sl <= 1.68) {
                prediction = "🟡 MODERATE";
            }
            else {
                prediction = "🔴 HIGH";
            }

        }
        else {

            if (sl <= 0.71) {
                prediction = "🟢 LOW";
            }
            else if (sl <= 1.61) {
                prediction = "🟡 MODERATE";
            }
            else {
                prediction = "🔴 HIGH";
            }

        }

    }

    let cssClass = "";

    if(prediction.includes("HIGH")){
        cssClass = "high";
    }
    else if(prediction.includes("MODERATE")){
        cssClass = "moderate";
    }
    else{
        cssClass = "low";
    }
    
    document.getElementById("result").innerHTML =
    `
    <div class="result-card ${cssClass}">
    ${prediction}
    </div>
    `;
}
