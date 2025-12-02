const API_URL = "http://145.239.93.176/";
      const raw = JSON.stringify({
        Username: "RcpPzApi",
        Password: "00a4121438e89af5af1f15bde3294329",
      });
      let myData;

      async function addWorkflow(enter, exit) {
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
          const userId = urlParams.get('id');

          const findEmployee = {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + myData
            },
            redirect: "follow"
          };
          const findEmployeeResponse = await fetch(API_URL+"api/employee/find/"+userId, findEmployee);
          const findEmployeeResult = await findEmployeeResponse.json();
          
          console.log(findEmployeeResult);
          
            const FirstName = findEmployeeResult.dataEnvelope.firstName;
            const LastName = findEmployeeResult.dataEnvelope.lastName;
            const EmployeeNumber = findEmployeeResult.dataEnvelope.employeeNumber;
            const now = new Date();


          const newWorkFlow = JSON.stringify({
          
                "Employee":{
                    "id": userId,
                    "employeeNumber": EmployeeNumber,
                    "firstName": FirstName,
                    "lastName": LastName
                },
                "ActionDate": now,
                "EnterTime": enter,
                "ExitTime": exit
              
          });

          const addWorkFlowRequestOptions = {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + myData 
            },
            body: newWorkFlow,
            redirect: "follow"
          }
          
          const addWorkFlowResponse = await fetch(API_URL + "api/workflow/add", addWorkFlowRequestOptions);
          const addWorkflowResult = await addWorkFlowResponse.json();
          console.log(addWorkflowResult);

          alert("Dodano czas pracy!");
        }catch(error){
            console.log(error);
            alert("Wystąpił błąd!");
        }
      }

      document.querySelector("#add").addEventListener("click", () => {
        const enter = document.querySelector("#enter").value;
        const exit = document.querySelector("#exit").value;
        addWorkflow(enter, exit);
    });

       