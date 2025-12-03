//Trenger noen imports som er referanser fra HTML til javascript:

//Ref til legend fra HTML - hvor man skriver navn på ønsket liste
const listName = document.querySelector("#list-name");

//Ref til input fra HTML - hvor man skriver det man ønsker å ha inn i listen
const inputElement = document.querySelector("#input-element");

//Ref til container fra HTML - container for listen man skriver inn i input
const listElement = document.querySelector("#list-element");

//Ref til button fra HTML - der man kan trykke for å legge til nye elementer i listen
const addBtn = document.querySelector("#add-btn");

//Ref til button fra HTML - der man kan trykke for å delete alle elementene i listen
const deleteBtn = document.querySelector("#delete-btn");

let myList = [];

//Dette ønsker jeg å oppnå:

//Lage en delete button som sletter all data gitt, myList og renderItems
deleteBtn.addEventListener("click", () => {
  myList = [];
  renderItems();
});

//Lage en add button som tar inn og lagrer informasjonen gitt i input field
//Sett i addeventlistner, for at den skal lytte etter klikk
addBtn.addEventListener("click", () => {
  if (inputElement.value === "") {
    return "Input is empty"; // stopper funksjonen fra å gi tomme elementer plass i listen
  }
  myList.push(inputElement.value);
  //Tømme input field etter hver gang man klikker på knappen
  inputElement.value = "";
  //Kaller på renderItems som er funksjonen liste elementene skal inn i
  renderItems();
});
inputElement.addEventListener("keydown", (e) => {
  //Bruker en if statment for å spesifikt lete etter en key på tastaturet (Enter)
  if (e.key === "Enter" || e.key === 13) {
    e.preventDefault();
    if (inputElement.value === "") {
      return "Input is empty"; // stopper funksjonen fra å gi tomme elementer plass i listen
    }
    myList.push(inputElement.value);
    // Tømme input field etter hver gang man klikker på knappen
    inputElement.value = "";
    //Kaller på renderItems som er funksjonen liste elementene skal inn i
    renderItems();
  }
});
//Lage en funksjon som tar inn informasjonen fra input field, og plasserer den.
function renderItems() {
  //Lage en variabel for å holde liste elementene
  let listItems = "";
  //Log out the items in the myList array using a for loop
  for (let i = 0; i < myList.length; i++) {
    //Legge til input data til listItems og sette de oppi en punkt liste.
    listItems += "<li>" + myList[i] + "</li>";
  }
  //La inn en if statment som stopper å adde elementer til listen etter 12. Da er det ikke mer plass
  if (myList.length > 12) {
    return "You can have max 12 elements.";
  }
  //Gjengi listeelementene inni ul listen ved å brukte .innerHTML. For å kunne hente data fra HTML
  listElement.innerHTML = listItems;
}

//EKSEMPEL: skrevet en to-do list i html. Nå skal jeg lage den om til en Christmas Wishlist.
//Her bytter jeg navn på skjemaet, da jeg ønsket å lage en ønskeliste.
//Her kan man endre liste navnene til det man ønsker ett skjema om, kanskje en handleliste?
listName.textContent = "My Christmas Wishlist";
addBtn.textContent = "Add Wish";
deleteBtn.textContent = "Delete Wishlist";
listName.style.color = "#780000";
inputElement.style.background = "#f1e8df";
inputElement.style.borderColor = "#780000";
addBtn.style.background = "#f1e8df";
addBtn.style.borderColor = "#780000";
addBtn.style.color = "#000000";
deleteBtn.style.background = "#f1e8df";
deleteBtn.style.borderColor = "#780000";
deleteBtn.style.color = "#000000";
//Kommenter ut dette så ser du det orginale designet :)
