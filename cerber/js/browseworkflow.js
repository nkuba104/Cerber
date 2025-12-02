const API_URL = "http://145.239.93.176/";
      const raw = JSON.stringify({
        Username: "RcpPzApi",
        Password: "00a4121438e89af5af1f15bde3294329",
      });
      let myData;
      var firstName;
      var lastName;
      var monthValue

      async function browseWorkflow(monthValue) {
        try {
          const requestOptions = {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: raw,
            redirect: "follow",
          };
          const response = await fetch(
            API_URL + "Auth/createToken",
            requestOptions
          );
          myData = await response.json();
          console.log(myData);

          const queryString = window.location.search;
          const urlParams = new URLSearchParams(queryString);
          const employeeNumber = urlParams.get('en');

          console.log(employeeNumber);

          const browseWorkflow = {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + myData
            },
            redirect: "follow"
          };
          const browseWorkflowResponse = await fetch(API_URL+`api/workflow/GetWorkflowsOfEmployeeMonth/${employeeNumber}/${monthValue}`, browseWorkflow);
          const browseWorkflowResult = await browseWorkflowResponse.json();
          
          var name = browseWorkflowResult.dataEnvelope[0];
          firstName = name.employee.firstName
          lastName = name.employee.lastName;

          document.querySelector("#imie").innerHTML = firstName;
          document.querySelector("#nazwisko").innerHTML = lastName;
          document.querySelector("#content").innerHTML = "Brak danych do wyświetlenia!"
          document.querySelector("#content").innerHTML = `<table class="table table-hover my-2 align-middle">
          <thead>
              <tr>
                  <th scope="col">Dzień</th>
                  <th scope="col">Czas wejścia</th>
                  <th scope="col">Czas wyjścia</th>
                  <th scope="col">Czas pracy</th>
                  <th scope="col" data-html2canvas-ignore="true">Edytuj</th>
              </tr>
          </thead>
          <tbody id="pracownicy">`;

          let workTimeSumInMinutes = 0;

          console.log(browseWorkflowResult);
          browseWorkflowResult.dataEnvelope.forEach((element) => {
          const workTimeInMinutes = convertTimeToMinutes(element.workTime.slice(11));
          workTimeSumInMinutes += workTimeInMinutes;
          
          const addli = `<tr><th scope="row">${element.enterTime.slice(0,10)}</th>
                <td>${element.enterTime.slice(11)}</td>
                <td>${element.exitTime.slice(11)}</td>
                <td>${element.workTime.slice(11)}</td>
                <td data-html2canvas-ignore="true"><a href=editworkflow.html?en=${employeeNumber}&enter=${element.enterTime}&exit=${element.exitTime}&id=${element.id}><i class="fa-solid fa-pen-to-square" style="color: var(--primary)"></i></a></td>
              </tr>`;
          document.querySelector("#pracownicy").insertAdjacentHTML("beforeend", addli);
        });
        const hours = Math.floor(workTimeSumInMinutes / 60);
        const minutes = workTimeSumInMinutes % 60;
        const formattedWorkTimeSum = `${hours.toString().padStart(2, "0")}h ${minutes
          .toString()
          .padStart(2, "0")}min`;

        document.querySelector("#pracownicy").insertAdjacentHTML(
          "beforeend",
          `</tbody></table> <h5 class="text-right my-3">Suma przpracowanych godzin: ${formattedWorkTimeSum}</h5>`
        );

        return firstName,lastName;
        }catch(error){
            console.log(error);
            document.querySelector("#content").innerHTML = "<h3 class='text-center'>Brak danych do wyświetlenia!</h3>";
        }
      }

var currentDate = new Date();
monthValue = currentDate.toISOString().substring(0, 7);

document.querySelector("#month").value = monthValue;

browseWorkflow(monthValue);

document.querySelector("#change-month").addEventListener("click", () => {
    monthValue = document.querySelector("#month").value;
    browseWorkflow(monthValue);
});

function convertTimeToMinutes(time) {
  const [hours, minutes] = time.split(":");
  return Number(hours) * 60 + Number(minutes);
}

function generatePDF(firstName, lastName, monthValue) {
  const element = document.querySelector(".doRaportu");
  var opt = {
      margin:       1,
      filename:     `raport_${lastName}_${firstName}_${monthValue}.pdf`,
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2 },
      jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    // Choose the element that our invoice is rendered in.
    html2pdf().set(opt).from(element).save();
  }

  document.querySelector("#generate").addEventListener("click", () => {
    generatePDF(firstName,lastName,monthValue);
  });