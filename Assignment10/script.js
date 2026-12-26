const loadButton = document.querySelector("#load-students");
const statusMessage = document.querySelector("#status");
const studentList = document.querySelector("#student-list");

loadButton.addEventListener("click", () => {
    const request = new XMLHttpRequest();
    statusMessage.textContent = "Loading students...";
    studentList.replaceChildren();

    request.addEventListener("load", () => {
        if (request.status < 200 || request.status >= 300) {
            statusMessage.textContent = `Could not load students (HTTP ${request.status}).`;
            return;
        }

        try {
            const students = JSON.parse(request.responseText);
            students.forEach((student) => {
                const item = document.createElement("li");
                item.textContent = `${student.name} - ${student.course}`;
                studentList.append(item);
            });
            statusMessage.textContent = "Student list loaded.";
        } catch (error) {
            statusMessage.textContent = "The student data could not be read.";
            console.error("Invalid student data:", error);
        }
    });

    request.addEventListener("error", () => {
        statusMessage.textContent = "The request failed. Check that the web server is running.";
    });

    request.open("GET", "students.json");
    request.send();
});
