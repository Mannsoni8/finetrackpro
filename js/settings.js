const fullName =
document.getElementById("fullName");

const currency =
document.getElementById("currency");

if(fullName){

    fullName.value =
        loggedInUser.username;

}

const savedCurrency =
localStorage.getItem("currency");

if(savedCurrency && currency){

    currency.value =
        savedCurrency;

}

const settingsForm =
document.getElementById("settingsForm");

if(settingsForm){

settingsForm.addEventListener("submit",(e)=>{

    e.preventDefault();

    loggedInUser.username =
        fullName.value;

    localStorage.setItem(
        "loggedInUser",
        JSON.stringify(loggedInUser)
    );

    localStorage.setItem(
        "currency",
        currency.value
    );

    alert("Settings Saved");

});

}
