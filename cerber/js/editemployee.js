const firstNameInput = document.querySelector("#firstName");
const lastNameInput = document.querySelector("#lastName");
const employeeNumberInput = document.querySelector("#employeeNumber");
const employmentDateInput = document.querySelector("#employmentDate");
const dismissalDateInput = document.querySelector("#dismissalDate");

const queryString = window.location.search;
const urlParams = new URLSearchParams(queryString);
const en = urlParams.get('en');

const API_URL = "http://145.239.93.176/";
      const raw = JSON.stringify({
        Username: "RcpPzApi",
        Password: "00a4121438e89af5af1f15bde3294329",
      });
      let myData;

      async function findEmployee() {
        try {
          const requestOptions = {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: raw,
            redirect: "follow"
          };
          const response = await fetch(
            API_URL + "Auth/createToken",
            requestOptions
          );
          myData = await response.json();
          console.log(myData);

          const findEmployeeRequestOptions = {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: "Bearer " + myData,
            },
            redirect: "follow"
          };
          const findEmployeeResponse = await fetch(
            API_URL + "api/employee/browse/" + en,
            findEmployeeRequestOptions
          );
          const findEmployeeResult = await findEmployeeResponse.json();
          console.log(findEmployeeResult);

          const element = findEmployeeResult.dataEnvelope[0];

          var id = element.id;

          firstNameInput.value = element.firstName;
          lastNameInput.value = element.lastName;
          employeeNumberInput.value = element.employeeNumber;
          employmentDateInput.value = element.employmentDate;
          dismissalDateInput.value = element.dismissalDate;

          document.querySelector("#edit").addEventListener("click",async () => {
            var firstName = firstNameInput.value;
            var lastName  =  lastNameInput.value;
            var employeeNumber  =  employeeNumberInput.value;
            var employmentDate  =  employmentDateInput.value;
            var dismissalDate  =  dismissalDateInput.value;

            const queryBody = JSON.stringify({
        
                "Id":id,
                "EmployeeNumber":employeeNumber,
                "FirstName": firstName,
                "LastName": lastName,
                "EmploymentDate": employmentDate,
                "DismissalDate": dismissalDate
            
        });
    
        const editEmployeeRequestOptions = {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + myData
            },
            body: queryBody,
            redirect: "follow",
        };
    
        const editEmployeeResponse = await fetch(API_URL + "api/employee/update", editEmployeeRequestOptions);
        const editEmployeeResult = await editEmployeeResponse.json();

        console.log(editEmployeeResult);
          });  

        }catch (error){
            console.log(error);
        }}

findEmployee();        