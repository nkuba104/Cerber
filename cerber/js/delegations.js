const API_URL = "http://145.239.93.176/";
const raw = JSON.stringify({
  Username: "RcpPzApi",
  Password: "00a4121438e89af5af1f15bde3294329",
});

let myData;

async function browseDelegations() {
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
    // console.log(myData);

    const browseRequest = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + myData,
      },
      redirect: "follow",
    };

    const browseResponse = await fetch(
      API_URL + "api/delegation/browse",
      browseRequest
    );
    const browseResult = await browseResponse.json();

    console.log(browseResult);
    // console.log(browseResult.dataEnvelope[0].id);
    const delegationTypes = {
      0: "Inwentaryzacja",
      5: "Przeprowadzka",
      10: "Otwarcie oddziału",
      15: "Wsparcie oddziału",
    };

    browseResult.dataEnvelope.forEach((element) => {
      const delegationType = delegationTypes[element.delegationType];

      const delegation = `
            <section class="delegation col-lg-5 p-2 m-2 w-45">
                <div class="row">
                    <div>Dlegacja: ${element.destination}</div>
                </div>
                <div class="row">
                    <div>Typ: ${delegationType}</div>
                </div>
                <div class="row">
                    <div>Miejsca: ${element.countedMembers}/${
        element.maxMembers
      }</div>
                </div>
                <div class="row">
                    <div>Czas trwania: ${element.dateFrom.slice(
                      0,
                      10
                    )}/${element.dateTo.slice(0, 10)}</div>
                </div>
                <div class="row">
                    <div>Opis: ${element.message}</div>
                    
                </div>
                <div class="row">
                    <div>Status: ${
                      element.isOpen ? "Aktywna" : "Zamknięta"
                    }</div>
                    
                </div>
                <div class="row"> <div><button class="btn edit" id="${
                  element.id
                }">Edytuj</button><button class="btn sign" id="${
        element.id
      }">Zapisz się</button><button class='btn close'id="${
        element.id
      }">Zamknij</button><button class='btn open' id="${
        element.id
      }">Otwórz</button>
      </div></div>
                
                
            </section>`;

      if (!(element.countedMembers >= element.maxMembers))
        document
          .querySelector("#main")
          .insertAdjacentHTML("beforeend", delegation);
    });
    let btns = document.querySelectorAll(".sign");
    let btn = document.querySelectorAll(".edit");
    let btn_close = document.querySelectorAll(".close");
    let btn_open = document.querySelectorAll(".open");
    btn_close.forEach(function (i) {
      i.addEventListener("click", function () {
        closeDelegation(i.id);
      });
    });
    btn_open.forEach(function (i) {
      i.addEventListener("click", function () {
        openDelegation(i.id);
      });
    });
    btn.forEach(function (i) {
      i.addEventListener("click", function () {
        const infoBox2 = document.querySelector(".info-box-parent2");
        const button_exit = document.querySelector("#addDelegation");
        infoBox2.style.display = "block";
        button_exit.addEventListener("click", function () {
          infoBox2.style.display = "none";
          const delegationId = i.id;
          const destination = document.querySelector("#destination").value;
          const message = document.querySelector("#message").value;
          const delegationType = Number(
            document.querySelector("#delegationType").value
          );
          const dateFrom = document.querySelector("#dateFrom").value;
          const dateTo = document.querySelector("#dateTo").value;
          const maxMembers = document.querySelector("#maxMembers").value;
          editDelegation(
            myData,
            destination,
            message,
            delegationType,
            dateFrom,
            dateTo,
            maxMembers,
            delegationId
          );
        });
      });
    });

    btns.forEach(function (i) {
      i.addEventListener("click", function () {
        const infoBox = document.querySelector(".info-box-parent");
        const decline = document.querySelector("#pass");
        const btn = document.querySelector("#submit");
        infoBox.style.display = "block";
        decline.addEventListener("click", function () {
          infoBox.style.display = "none";
        });
        btn.addEventListener("click", function () {
          infoBox.style.display = "none";
          const enployeid = document.querySelector("#userid").value;
          if (enployeid == "") {
            alert("Wpisz ID pracownika");
          } else {
            var userdata = getUser(enployeid);
            Promise.resolve(userdata).then((a) => {
              if (a.dataEnvelope[0] == null) {
                alert("Wprowadzone ID użytkownika jest nieprawidłowe");
                return;
              }
              alert("Pracownik został przypisany do delegacji");
              const userId = a.dataEnvelope[0].id;
              const userFirstName = a.dataEnvelope[0].firstName;
              const userLastName = a.dataEnvelope[0].lastName;
              const userNumber = a.dataEnvelope[0].employeeNumber;
              addUserToDelegation(
                userId,
                userFirstName,
                userLastName,
                userNumber,
                i.id
              );
            });
          }
        });
      });
    });
  } catch (error) {
    console.log(error);
  }
}
//////////////////////
////////////////////////
///////////////////////
//////////////////////FUNKCJA DO UZYTKOWNIKA

//////////////////////
////////////////////////
///////////////////////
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
////////////////////////////////////////
////////////////////////////////////////
////////////////////////////////////////
////////////////////////////////////////
////////////////////////////////////////

async function addUserToDelegation(
  userId,
  userFirstName,
  userLastName,
  userNumber,
  delegationId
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
        Id: delegationId,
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

browseDelegations();

/////////DELEGACJA

async function editDelegation(
  myData,
  destination,
  message,
  delegationType,
  dateFrom,
  dateTo,
  maxMembers,
  i
) {
  try {
    const delegationBody = JSON.stringify({
      Id: i,
      DateFrom: dateFrom,
      DateTo: dateTo,
      DelegationType: delegationType,
      IsOpen: true,
      IsActive: true,
      Message: message,
      Destination: destination,
      Departure: "Centrala",
      StartTime: dateFrom,
      CountedMembers: 0,
      MaxMembers: maxMembers,
      Members: [],
    });
    const addDelegationRequestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + myData,
      },
      body: delegationBody,
      redirect: "follow",
    };

    const addDelegationResponse = await fetch(
      API_URL + "api/delegation/update",
      addDelegationRequestOptions
    );
    const addDelegationResult = await addDelegationResponse.json();

    console.log(addDelegationResult);

    alert("Pomyślnie edytowano delegację");
  } catch (error) {
    alert("Wystąpił błąd!");
  }
}

async function closeDelegation(id) {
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
      API_URL + `api/delegation/close/${id}`,
      getRequest
    );
    const getResult = await getResponse.json();
    location.reload();
    // console.log(getResult);
    return getResult;
  } catch (error) {
    console.log(error);
  }
}
async function openDelegation(id) {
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
      API_URL + `api/delegation/open/${id}`,
      getRequest
    );
    const getResult = await getResponse.json();
    location.reload();
    // console.log(getResult);
    return getResult;
  } catch (error) {
    console.log(error);
  }
}
