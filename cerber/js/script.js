const API_URL = "http://145.239.93.176/";
const raw = JSON.stringify({
  Username: "RcpPzApi",
  Password: "00a4121438e89af5af1f15bde3294329",
});

async function addUserToDelegation(
  userId,
  userFirstName,
  userLastName,
  userNumber
) {
  let myData;
  try {
    const tokenRequest = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: raw,
      redirect: "follow",
    };
    const tokenResponse = await fetch(
      API_URL + "Auth/createToken",
      tokenRequest
    );
    myData = await tokenResponse.json();
    // console.log(myData);23
    const info = JSON.stringify({
      Employee: {
        EmployeeNumber: userNumber,
        FirstName: userFirstName,
        LastName: userLastName,
        Id: userId,
      },
      CreatedAt: "0001-01-01T00:00:00",
      UpdatedAt: "0001-01-01T00:00:00",
      command: "none",
      Delegation: {
        DateFrom: "2022-12-20T00:00:00",
        DateTo: "2022-12-20T00:00:00",
        Message: "Test",
        Destination: "Oświęcim",
        Departure: "Centrala",
        StartTime: "2022-12-20T15:30:00",
        Id: "0d3e81a9-17e8-4c05-a23a-30a6e345e340",
      },
    });

    const getRequest = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + myData,
      },
      body: info,
      redirect: "follow",
    };

    const getResponse = await fetch(
      API_URL + "api/delegationmember/add",
      getRequest
    );
    const getResult = await getResponse.json();

    console.log(getResult);
    return getResult;
  } catch (error) {
    console.log(error);
  }
}
////////////////////////////////////////
////////////////////////////////////////
////////////////////////////////////////
////////////////////////////////////////
////////////////////////////////////////

async function getUser(id) {
  let myData;
  try {
    const tokenRequest = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: raw,
      redirect: "follow",
    };
    const tokenResponse = await fetch(
      API_URL + "Auth/createToken",
      tokenRequest
    );
    myData = await tokenResponse.json();
    // console.log(myData);23

    const getRequest = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + myData,
      },
      redirect: "follow",
    };

    const getResponse = await fetch(
      API_URL + `api/employee/browse/${id}`,
      getRequest
    );
    const getResult = await getResponse.json();

    // console.log(getResult);
    return getResult;
  } catch (error) {
    console.log(error);
  }
}
btn = document.querySelector("#main-button");
btn.addEventListener("click", function () {
  var enployeid = prompt();
  var userdata = getUser(enployeid);
  Promise.resolve(userdata).then((a) => {
    const userId = a.dataEnvelope[0].id;
    const userFirstName = a.dataEnvelope[0].firstName;
    const userLastName = a.dataEnvelope[0].lastName;
    const userNumber = a.dataEnvelope[0].employeeNumber;
    addUserToDelegation(userId, userFirstName, userLastName, userNumber);
  });
});
