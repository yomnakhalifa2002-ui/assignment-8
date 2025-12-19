var firstName = document.getElementById("name");
var phoneNumber = document.getElementById("phone");
var email = document.getElementById("email");
var address = document.getElementById("address");
var group = document.getElementById("group");
var notes = document.getElementById("notes");
var searchInput = document.getElementById("searchInput");

let contactList = [];

function addContact(){
    let contact = {
        name: firstName.value,
        phone: phoneNumber.value,
        email: email.value,
        address: address.value,
        group: group.value,
        notes: notes.value
    }
    contactList.push(contact)
    console.log(contact);
    displayContact()
}
function displayContact(){
    let box = ""
    for(let i = 0; i<contactList.length; i++){
        box += `<div class="col-xl-4">
                <div class="card shadow-sm bg-white p-2 d-flex">
        <h4>${contactList[i].name}</h4>
        <div>
    <div class="phone-i">
    <i class="fa-solid fa-phone i-square"></i>
    </div>
    <p class="text-secondary">${contactList[i].phone}</p>
    </div>
    <div>
    <div class="email-i">
    <i class="fa-solid fa-envelope i-sqare"></i>
    </div>
    <p class="text-secondary">${contactList[i].email}</p>
    </div>
    <div>
    <div class="location-i i-square">
        <i class="fa-solid fa-location-dot"></i>
    </div>
    <p class="text-secondary">${contactList[i].address}</p>
    </div>
    </div>
    <button onclick="deleteContact()"><i class="fa-solid fa-trash text-secondary i-style i-square"></i></button>
                </div>`
}
document.getElementById('displayedContacts').innerHTML = box
}
function deleteContact(index){
    contactList.splice(index,1)
    displayContact()
}
function search(){
    let term = searchInput.value
    let box = ""
    for(let i = 0; i<contactList.length; i++){
        if(contactList[i].name.toLowerCase().includes(term) ||
            contactList[i].phone.toLowerCase().includes(term) ||
            contactList[i].email.toLowerCase().includes(term)){
        box += `<div class="col-xl-4">
                <div class="card shadow-sm bg-white p-2 d-flex">
        <h4>${contactList[i].name}</h4>
        <div>
    <div class="phone-i">
    <i class="fa-solid fa-phone i-square"></i>
    </div>
    <p class="text-secondary">${contactList[i].phone}</p>
    </div>
    <div>
    <div class="email-i">
    <i class="fa-solid fa-envelope i-sqare"></i>
    </div>
    <p class="text-secondary">${contactList[i].email}</p>
    </div>
    <div>
    <div class="location-i i-square">
        <i class="fa-solid fa-location-dot"></i>
    </div>
    <p class="text-secondary">${contactList[i].address}</p>
    </div>
    </div>
    <button onclick="deleteContact()"><i class="fa-solid fa-trash text-secondary i-style i-square"></i></button>
        </div>`
    }
    document.getElementById('displayedContacts').innerHTML = box
}}
