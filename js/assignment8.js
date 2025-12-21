let firstName = document.getElementById("name");
let phoneNumber = document.getElementById("phone");
let email = document.getElementById("email");
let address = document.getElementById("address");
let group = document.getElementById("group");
let notes = document.getElementById("notes");
let searchInput = document.getElementById("searchInput");

//searchInput.addEventListener('input', search);


let contactList = []; //array of contacts

if(localStorage.getItem("contactContainer")){
    contactList = JSON.parse(localStorage.getItem("contactContainer"))
    displayContact()
    totalContacts()
} //to display contacts once page is reloaded

function addContact(){ //add function
    let contact = {
        name: firstName.value,
        phone: phoneNumber.value,
        email: email.value,
        address: address.value,
        group: group.value,
        notes: notes.value
    }
    contactList.push(contact) //pushes contact to the array
    //addConfirmation()
    displayContact() //displays the contact to the user
    totalContacts() //updates the total number of contacts
    clearForm() //clears the form to add another contact without having to delete info
    localStorage.setItem("contactContainer", JSON.stringify(contactList))
}
//added local storage

function clearForm(){
    firstName.value = null
    phoneNumber.value = null
    email.value = null
    address.value = null
    group.value = null
    notes.value = null
}

function displayContact(){
    let box = "" //this section was not shown when all contacts are deleted, fixed through if condition
    if(contactList.length == 0){
        document.getElementById('displayedContacts').innerHTML =
                `<div class="col-xl-8">
                <div class="d-flex flex-column justify-content-center align-items-center text-center">
                <div class="bg-grey rounded-3 i-square">
                <i class="fa-solid fa-address-book"></i>
                </div>
                <div>
                <h5 class="text-secondary">No contacts found</h5>
                <p class="text-secondary">Click "Add Contact" to get started</p>
                </div>
                </div>
                <div>`}
    else{
        for(let i = 0; i<contactList.length; i++){
            box += `<div class="col-xl-6">
                <div class="card shadow-sm bg-white p-3 d-flex rounded-3 bg-grey-card">
                <h4>${contactList[i].name}</h4>
                <div class="d-flex mb-2">
                <div class="phone-i i-square rounded-3">
                <i class="fa-solid fa-phone"></i>
                </div>
                <p class="text-secondary ps-2">${contactList[i].phone}</p>
                </div>
                <div class= "d-flex mb-2">
                <div class="email-i i-square rounded-3">
                <i class="fa-solid fa-envelope"></i>
                </div>
                <p class="text-secondary ps-2">${contactList[i].email}</p>
                </div>
                <div class="d-flex mb-2">
                <div class="location-i i-square rounded-3">
                <i class="fa-solid fa-location-dot"></i>
                </div>
                <p class="text-secondary ps-2">${contactList[i].address}</p>
                </div>
                <div class= "group-bg rounded-3 p-2">
                <span>${contactList[i].group}</span>
                </div>
                <div class="d-flex justify-content-between">
                <div class="d-flex">
                <button class= "location-i rounded-3 i-square m-1"><i class="fa-solid fa-phone"></i></button>
                <button class= "email-i rounded-3 i-square m-1"><i class="fa-solid fa-envelope"></i></button>
                </div>
                <div class= "d-flex">
                <button class="i-square rounded-3 m-1"><i class="fa-regular fa-star text-secondary"></i></button>
                <button class="i-square rounded-3 m-1"><i class="fa-regular fa-heart text-secondary"></i></button>
                <button class="i-square rounded-3 m-1" onclick="updateInfo(${i})")><i class="fa-solid fa-pen text-secondary"></i></button>
                <button class="i-square rounded-3 m-1" onclick="deleteContact(${i})"><i class="fa-solid fa-trash text-secondary i-style"></i></button>
                </div>
                </div>
                </div>
                </div>`
} document.getElementById('displayedContacts').innerHTML = box}
}

function deleteContact(index){
    contactList.splice(index,1) //index, delete count
    displayContact()
    totalContacts()
    localStorage.setItem("contactContainer", JSON.stringify(contactList))
}

function search(){
    let term = searchInput.value
    let box = ""
    for(let i = 0; i<contactList.length; i++){
        if (contactList[i].name.toLowerCase().includes(term.toLowerCase()) ||
            contactList[i].phone.includes(term)||
            contactList[i].email.toLowerCase().includes(term.toLowerCase())){
            displayContact()}
}}
//updated total number of contact
function totalContacts (){
    document.getElementById("totalContacts").innerHTML = contactList.length
    document.getElementById("totalContacts2").innerHTML = contactList.length}

function addConfirmation(){
    Swal.fire("New contact is added");
}

function setUpdateInfo(){
    firstName.value = contactList[index].name
    phoneNumber.value = contactList[index].phone
    email.value = contactList[index].email
    address.value = contactList[index].address
    group.value = contactList[index].group
    notes.value = contactList[index].notes
}

function updateInfo(index){
    let contact = {
        name: firstName.value,
        phone: phoneNumber.value,
        email: email.value,
        address: address.value,
        group: group.value,
        notes: notes.value
    }
}