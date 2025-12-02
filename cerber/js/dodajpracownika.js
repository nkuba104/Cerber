// import { generateUUID } from "./general.js";

const API_URL = "http://145.239.93.176/";
const raw = JSON.stringify({
  Username: "RcpPzApi",
  Password: "00a4121438e89af5af1f15bde3294329",
});
let myData, quantityEmployees;
function actuallDate() {
  date = new Date();

  const dateFormat =
    date.getFullYear() +
    "-" +
    ((date.getMonth() + 1).length != 2
      ? "0" + (date.getMonth() + 1)
      : date.getMonth() + 1) +
    "-" +
    (date.getDate().length == 2 ? "0" + date.getDate() : date.getDate()) +
    "T" +
    date.getHours() +
    ":" +
    date.getMinutes() +
    ":" +
    date.getSeconds();
  return dateFormat;
}
actuallDate = actuallDate();

function generateUUID() {
  var d = new Date().getTime();
  var d2 =
    (typeof performance !== "undefined" &&
      performance.now &&
      performance.now() * 1000) ||
    0;
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
    var r = Math.random() * 16;
    if (d > 0) {
      r = (d + r) % 16 | 0;
      d = Math.floor(d / 16);
    } else {
      r = (d2 + r) % 16 | 0;
      d2 = Math.floor(d2 / 16);
    }
    return (c === "x" ? r : (r & 0x3) | 0x8).toString(16);
  });
}

async function getToken() {
  try {
    const requestOptions = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: raw,
      redirect: "follow",
    };
    const response = await fetch(API_URL + "Auth/createToken", requestOptions);
    myData = await response.json();
    console.log(myData);
    return myData;
  } catch (error) {
    console.log(error);
  }
}

async function addEmployee(
  token,
  firstName,
  lastName,
  employeeNumber,
  id,
  actuallDate
) {
  try {
    const employee = JSON.stringify({
      Id: id,
      EmployeeNumber: String(employeeNumber),
      FirstName: firstName,
      LastName: lastName,
      Agency: 1,
      Status: 0,
      Branch: 1,
      EmploymentDate: actuallDate,
      DismissalDate: "2024-01-01",
      Card: "0",
      EmployeeRegisterType: 1,
      SelfRegister: true,
      Confirmed: true,
    });

    const addEmployeeRequestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      body: employee,
      redirect: "follow",
    };
    const addEmployeeResponse = await fetch(
      API_URL + "api/employee/add",
      addEmployeeRequestOptions
    );
    const addEmployeeResult = await addEmployeeResponse.json();
    console.log(addEmployeeResult);
  } catch (error) {
    console.error(error);
  }
}
const button = document.querySelector("#register-button");
button.addEventListener("click", () => {
  const firstName = document.querySelector("#firstName").value;
  const lastName = document.querySelector("#lastName").value;
  const id = generateUUID();

  myData = getToken();

  Promise.resolve(myData)
    .then((result) => {
      const myVariable = result;
      const Employees = browseEmployee(myVariable);
      Promise.resolve(Employees).then((result) => {
        quantityEmployees = result.dataEnvelope.length + 1;
        addEmployee(
          myVariable,
          firstName,
          lastName,
          quantityEmployees,
          id,
          actuallDate
        );
        console.log(quantityEmployees);
        alert(`Użytkownik został pomyślnie dodany`);
      });
    })
    .catch((error) => {
      alert("Nie udało się dodać użytkownika");
    });
});

async function browseEmployee(token) {
  try {
    const addEmployeeRequestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },

      redirect: "follow",
    };
    const addEmployeeResponse = await fetch(
      API_URL + "api/employee/browse",
      addEmployeeRequestOptions
    );
    const addEmployeeResult = await addEmployeeResponse.json();
    return addEmployeeResult;
    console.log(addEmployeeResult);
  } catch (error) {
    console.error(error);
  }
}
