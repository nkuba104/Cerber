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
            const statusTypes = {
              0: "Nowy",
              1: "Test",
              2: "Test",
              5: "Zatrudniony",
              10: "Wyjechał",
              15: "Zwolniony",
            };            
          // Wyświetlanie pracowników w formie tabeli
            addEmployeeResult.dataEnvelope.forEach((element) => {
              const delegationType = statusTypes[element.status];
               n++;
              if(element.status == 15){
                const addli = `<tr style="background: #ff655c;"><th scope="row">${n}</th>
                    <td>${element.firstName}</td>
                    <td>${element.lastName}</td>
                    <td>${element.employeeNumber}</td>
                    <td><button class=change-month data-id=${element.id} data-fname=${element.firstName} data-lname=${element.lastName} data-en=${element.employeeNumber}>${delegationType}</button></td>
                    <td><a href=editemployee.html?en=${element.employeeNumber}><i class="fa-solid fa-pen-to-square" style="color: var(--primary)"></i></a></td>
                    </tr>`;
                  document.querySelector("#pracownicy").insertAdjacentHTML("beforeend", addli);

              }else {
              const addli = `<tr><th scope="row">${n}</th>
                    <td>${element.firstName}</td>
                    <td>${element.lastName}</td>
                    <td>${element.employeeNumber}</td>
                    <td><button class=change-month data-id=${element.id} data-fname=${element.firstName} data-lname=${element.lastName} data-en=${element.employeeNumber}>${delegationType}</button></td>
                    <td><a href=editemployee.html?en=${element.employeeNumber}><i class="fa-solid fa-pen-to-square" style="color: var(--primary)"></i></a></td>
                    </tr>`;
                  document.querySelector("#pracownicy").insertAdjacentHTML("beforeend", addli);

                }
                  
            });
            let btns = document.querySelectorAll("button");
            btns.forEach(i => {
              i.addEventListener("click", event => {
                const infoBox = document.querySelector(".info-box-parent");
                const decline = document.querySelector("#pass");
                const btn = document.querySelector("#submit");
                const employeeid = event.target.getAttribute("data-id");
                const employeefname = event.target.getAttribute("data-fname");
                const employeelname = event.target.getAttribute("data-lname");
                const employeeen = event.target.getAttribute("data-en");

                infoBox.style.display = "block";
                decline.addEventListener("click", function () {
                  infoBox.style.display = "none";
                });
                btn.addEventListener("click", function () {
                  infoBox.style.display = "none";
                  console.log(employeeid);
                  const statusValue = Number(document.querySelector("#status").value);
                  console.log(statusValue);
                  const statusBody = JSON.stringify({
                    "Id":employeeid,
                    "Status": statusValue,
                    "EmployeeNumber": employeeen,
                    "FirstName": employeefname,
                    "LastName": employeelname
                  });

                  const changeStatusRequestOptions = {
                    method: "POST",
                    headers: { 
                      "Content-Type": "application/json",
                      "Authorization": "Bearer "+ myData
                   },
                    body: statusBody,
                    redirect: "follow"
                  };
                  var added = changeEmployeeStatus(changeStatusRequestOptions);
                  Promise.resolve(added).then(res => {
                    alert("Dodano");
                    location.reload();
                  }).catch(error =>{
                    console.log(error);
                    alert("Błąd");
                  });


                });
              });
            });

        } catch (error) {
          console.error(error);
        }
      }

      async function changeEmployeeStatus(changeStatusRequestOptions){
                  const changeStatusResponse = await fetch(API_URL + "api/employee/update", changeStatusRequestOptions);
                  const changeStatusResult = await changeStatusResponse.json();
                  console.log(changeStatusResult);

      }

      browseEmployee();