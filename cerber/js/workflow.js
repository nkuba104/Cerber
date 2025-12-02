const API_URL = "http://145.239.93.176/";
      const raw = JSON.stringify({
        Username: "RcpPzApi",
        Password: "00a4121438e89af5af1f15bde3294329",
      });
      let myData;

      async function browseEmployee() {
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

          const addEmployeeRequestOptions = {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: "Bearer " + myData,
            },
            redirect: "follow",
          };
          const addEmployeeResponse = await fetch(
            API_URL + "api/employee/browse",
            addEmployeeRequestOptions
          );
          const addEmployeeResult = await addEmployeeResponse.json();
          console.log(addEmployeeResult);
            let n=0;
          // Wyświetlanie pracowników w formie tabeli
            addEmployeeResult.dataEnvelope.forEach((element) => {
                n++;
              const addli = `<tr><th scope="row">${n}</th>
                    <td>${element.firstName}</td>
                    <td>${element.lastName}</td>
                    <td>${element.employeeNumber}</td>
                    <td><a href=employeeworkflow.html?en=${element.employeeNumber} class=link>Sprawdź </a>/<a href=addworkflow.html?id=${element.id} class=link> Dodaj</a></td>
                  </tr>`;
              document.querySelector("#pracownicy").insertAdjacentHTML("beforeend", addli);
            });
        } catch (error) {
          console.error(error);
        }
      }

      browseEmployee();