let myData;
const API_URL = "http://145.239.93.176/";
const raw = JSON.stringify({
    Username: "RcpPzApi",
    Password: "00a4121438e89af5af1f15bde3294329",
});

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

async function getToken(){
    try {
        const requestOptions = {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: raw,
            redirect: "follow",            
        };
        const response = await fetch(API_URL + "Auth/createToken", requestOptions);
        myData = await response.json();
        return myData;

    } catch (error) {
        console.log(error);
    }
}


async function newDelegation(
    myData,
    destination,
    message,
    delegationType,
    dateFrom,
    dateTo,
    maxMembers,
    uuid){
        try {
            const delegationBody = JSON.stringify({
                "Id": uuid,
                "DateFrom": dateFrom,
                "DateTo": dateTo,
                "DelegationType":delegationType,
                "IsOpen":true,
                "IsActive":true,
                "Message": message,
                "Destination": destination,
                "Departure":"Centrala",
                "StartTime": dateFrom,
                "CountedMembers":0,
                "MaxMembers": maxMembers,
                "Members":[]
            });
            const addDelegationRequestOptions = {
                method: "POST",
                headers: {
                        "Content-Type": "application/json",
                         Authorization: "Bearer " + myData 
                },
                body: delegationBody,
                redirect: "follow"
            };

            const addDelegationResponse = await fetch(API_URL + "api/delegation/add", addDelegationRequestOptions);
            const addDelegationResult = await addDelegationResponse.json();

            console.log(addDelegationResult);

            alert("Dodano delegację!");
        } catch (error) {
            alert("Wystąpił błąd!");
        }
}

document.querySelector("#addDelegation").addEventListener("click",async () => {
    myData = await getToken();



    const destination = document.querySelector("#destination").value;
    const message = document.querySelector("#message").value;
    const delegationType = Number(document.querySelector("#delegationType").value);
    const dateFrom = document.querySelector("#dateFrom").value;
    const dateTo = document.querySelector("#dateTo").value;
    const maxMembers = document.querySelector("#maxMembers").value;
    const uuid = generateUUID();
    console.log(myData, delegationType);
    newDelegation(myData, destination, message, delegationType, dateFrom, dateTo, maxMembers, uuid);
});