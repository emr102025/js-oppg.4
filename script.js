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
addBtn.addEventListener("click", () => {
  myList.push(inputElement.value);
  // Clear out the input field
  inputElement.value = "";
  //Call the renderLeads() function
  renderItems();
});
addBtn.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === 13) {
    e.preventDefault();
    e.stopPropagation();
    myList.push(inputElement.value);
    // Clear out the input field
    inputElement.value = "";
    //Call the renderLeads() function
    renderItems();
  }
});
//renderLeads() function
function renderItems() {
  //lage en variabel for å holde liste elementene
  let listItems = "";
  //Log out the items in the myList array using a for loop
  for (let i = 0; i < myList.length; i++) {
    //Add the item to the listItems variable
    listItems += "<li>" + myList[i] + "</li>";
  }
  //Render the listItems inside the unordered list using ulEl.innerHTML
  listElement.innerHTML = listItems;
}

//Her bytter jeg navn på skjemaet, da jeg ønsket å lage en ønskeliste.
//Her kan man endre liste navnene til det man ønsker ett skjema om, kanskje en handleliste?
listName.textContent = "My Christmas Wishlist";
addBtn.textContent = "Add Wish";
deleteBtn.textContent = "Delete Wishlist";

//Skifter farge på bakgrunn
//.style.background = "blue";
//skifter farge på tekst
//.style.color = "blue";
