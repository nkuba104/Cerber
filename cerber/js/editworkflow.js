document.querySelector(".login-link").addEventListener("click", () => window.history.back());

const queryString = window.location.search;
const urlParams = new URLSearchParams(queryString);
const employeeNumber = urlParams.get('en');
var enterTime = urlParams.get('enter');
var exitTime = urlParams.get('exit');
const workflowId = urlParams.get('id');

const enterTimeInput = document.querySelector("#enterTime");
const exitTimeInput = document.querySelector("#exitTime");

enterTimeInput.value = enterTime;
exitTimeInput.value = exitTime;

const API_URL = "http://145.239.93.176/";
const raw = JSON.stringify({
    Username: "RcpPzApi",
    Password: "00a4121438e89af5af1f15bde3294329",
});
let myData;

document.querySelector("#edit").addEventListener("click",async () => {
    enterTime = enterTimeInput.value;
    exitTime = exitTimeInput.value;

    try {
        const requestOptions = {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: raw,
            redirect: "follow",
        };
        const response = await fetch(
            API_URL + "Auth/createToken",
            requestOptions
        );
        myData = await response.json();
        console.log(myData);

        const getEmployeeRequestOptions = {
            method: "POST",
            headers: {
                Authorization: "Bearer " + myData
            },
            redirect: "follow"
        };

        const getEmployeeResponse = await fetch(API_URL + "api/employee/browse/" + employeeNumber, getEmployeeRequestOptions);
        const getEmployeeResult = await getEmployeeResponse.json();

        console.log(getEmployeeResult);

        const firstName = getEmployeeResult.dataEnvelope[0].firstName;
        const lastName = getEmployeeResult.dataEnvelope[0].lastName;
        const employeeId = getEmployeeResult.dataEnvelope[0].id;
    
        

    const queryBody = JSON.stringify({
        
            "id": workflowId,
                "Employee":{
                        "employeeNumber": employeeNumber,
                        "firstName": firstName,
                        "lastName": lastName,
                        "id": employeeId
                    },
                    "enterTime": enterTime,
                    "exitTime": exitTime
        
    });

    const editWorkFlowRequestOptions = {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + myData
        },
        body: queryBody,
        redirect: "follow",
    };

    const editWorkFlowResponse = await fetch(API_URL + "api/workflow/update", editWorkFlowRequestOptions);
    const editWorkFlowResult = await editWorkFlowResponse.json();

    console.log(editWorkFlowResult);
    alert("Zmieniono godziny pracy!");
    window.history.back();

    } catch (error) {
        console.log(error);    
    }

});


