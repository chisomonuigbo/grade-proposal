function renderAppendices() {

    const container = document.getElementById("appendixList");

    container.innerHTML = "";

    appendixData.forEach(appendix => {

        const card = document.createElement("div");

        card.className = "appendix-card";
        card.id = appendix.id;

        card.innerHTML = `
            <p class="evidence-label">
                Appendix ${appendix.number}
            </p>

            <h3>${appendix.title}</h3>

            <p class="appendix-description">
                ${appendix.description}
            </p>

            <details class="appendix-details">

                <summary>View Supporting Document</summary>

                <iframe
                    src="${appendix.file}"
                    title="${appendix.title}"
                    class="pdf-viewer"
                    loading="lazy">
                </iframe>

                <a href="${appendix.file}"
                   target="_blank"
                   rel="noopener noreferrer"
                   class="evidence-link">
                    Open ${appendix.type === "spreadsheet" ? "Spreadsheet" : "PDF"} in new tab →
                </a>

            </details>
        `;

        container.appendChild(card);
    });
}

document.addEventListener("DOMContentLoaded", () => {

    const weeklyLabor = [
        0,   // Week 1
        5,   // Week 2
        0,   // Week 3
        0,   // Week 4
        0,   // Week 5
        0,   // Week 6
        30,  // Week 7
        137, // Week 8
        140, // Week 9
        72,  // Week 10
        108, // Week 11
        156, // Week 12
        42,  // Week 13
        178  // Week 14
    ];

    const chart = document.getElementById("weeklyChart");

    const total = weeklyLabor.reduce((sum, min) => sum + min, 0);

    document.getElementById("totalLabor").textContent =
        `${Math.floor(total / 60)}h ${total % 60}m`;

    const maxMinutes = 180;

    weeklyLabor.forEach((minutes, index) => {

        const column = document.createElement("div");
        column.className = "week-column";

        const height = (minutes / maxMinutes) * 75;

        column.innerHTML = `
            <span class="week-value">${minutes}</span>

            <div
                class="week-bar ${index >= 6 ? "later" : ""}"
                style="height: ${height}%;"
                title="Week ${index + 1}: ${minutes} minutes">
            </div>

            <span class="week-label">
                W${index + 1}
            </span>
        `;

        chart.appendChild(column);
    });
});

function updateStatistics() {

    const totalMinutes = laborLog.reduce(
        (sum, entry) => sum + entry.minutes, 0
    );

    const totalSessions = laborLog.length;

    const laterMinutes = laborLog
        .filter(entry => entry.week >= 7)
        .reduce((sum, entry) => sum + entry.minutes, 0);

    const laterPercentage = totalMinutes
        ? (laterMinutes / totalMinutes) * 100
        : 0;

    const averageEngagement = totalSessions
        ? laborLog.reduce(
            (sum, entry) => sum + entry.engagement, 0
          ) / totalSessions
        : 0;

    document.getElementById("totalLabor").textContent =
        `${Math.floor(totalMinutes / 60)}h ${totalMinutes % 60}m`;

    document.getElementById("totalSessions").textContent =
        totalSessions;

    document.getElementById("laterLabor").textContent =
        `${laterPercentage.toFixed(1)}%`;

    document.getElementById("averageEngagement").textContent =
        `${averageEngagement.toFixed(1)}/5`;
}

function renderWeeklyChart() {

    const chart = document.getElementById("weeklyChart");

    chart.innerHTML = "";

    const totalWeeks = Math.max(
        14,
        ...laborLog.map(entry => entry.week)
    );

    const weeklyLabor = Array(totalWeeks).fill(0);

    laborLog.forEach(entry => {
        weeklyLabor[entry.week - 1] += entry.minutes;
    });

    const maxMinutes = Math.max(1, ...weeklyLabor);

    weeklyLabor.forEach((minutes, index) => {

        const column = document.createElement("div");

        column.className = "week-column";

        const height = (minutes / maxMinutes) * 75;

        column.innerHTML = `
            <span class="week-value">${minutes}</span>

            <div
                class="week-bar ${index >= 6 ? "later" : ""}"
                style="height: ${height}%;"
                title="Week ${index + 1}: ${minutes} minutes">
            </div>

            <span class="week-label">
                W${index + 1}
            </span>
        `;

        chart.appendChild(column);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    updateStatistics();
    renderWeeklyChart();
    renderAppendices();
});