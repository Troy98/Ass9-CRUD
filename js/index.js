var userName = document.getElementById("userName");
var userPhone = document.getElementById("userPhone");
var userEmail = document.getElementById("userEmail");
var userAddress = document.getElementById("userAddress");
var userCategory = document.getElementById("userCategory");
var userNotes = document.getElementById("userNotes");
var userFavorite = document.getElementById("userFavorite");
var userEmergency = document.getElementById("userEmergency");


var rowData = document.getElementById("rowData");
var userSearch = document.getElementById("userSearch");



var totalContacts = document.getElementById("totalContacts");
var totalFavorite = document.getElementById("totalFavorite");
var totalEmergency = document.getElementById("totalEmergency");
var totalCards = document.getElementById("totalCards");


var saveBtn = document.getElementById("saveBtn");

var noContacts = document.getElementById("noContacts");

var favCards = document.getElementById("favCards");

var emergCards = document.getElementById("emergCards");

var modal = new bootstrap.Modal(document.getElementById('staticBackdrop'));


function validateAll(element){
    var text=element.value;
    var regex={
        userName:/^[A-Za-z ]{2,50}$/,
        userPhone:/^01[0-2,5]{1}[0-9]{8}$/,
        userEmail:/^[a-zA-Z0-9._%+-]+\@{1}[a-zA-Z0-9.-]+\.{1}[a-zA-Z]{2,}$/,
        userAddress:/^[a-zA-Z0-9 ]+$/,
        userCategory:/^(Family|Friends|Work|School|Others)$/,
    };
    if(regex[element.id].test(text)){
        element.classList.add("is-valid");
        element.classList.remove("is-invalid");
        return true; 
    }else{
        element.classList.add("is-invalid");
        element.classList.remove("is-valid");
        return false;
    }
    
};




var usersList = JSON.parse(localStorage.getItem("users")) || [];
if(usersList.length > 0){
    noContacts.classList.add("d-none");
    displayUsers();
}
updateCounters();
displayFavorites();
displayEmergency();
localStorage.setItem("users", JSON.stringify(usersList));

var isEditing=false;


function addContact() {
    if(validateAll(userName) && validateAll(userPhone) && validateAll(userEmail)){
        var newUser = {
            name: userName.value,
            phone: userPhone.value,
            email: userEmail.value,
            address: userAddress.value,
            category: userCategory.value,
            notes: userNotes.value,
            favorite: userFavorite.checked ? "Yes" : "No",
            emergency: userEmergency.checked ? "Yes" : "No",
            color:assignRandomColors()|| '#000',
        };

        if(isEditing) {  
        usersList[globalIndex] = newUser;
            isEditing = false; 
        } else {
            usersList.push(newUser); 
        }

        localStorage.setItem("users", JSON.stringify(usersList));
        clearForm();
        noContacts.classList.add("d-none");
        displayUsers();
        updateCounters();
        displayFavorites();
        displayEmergency();
        modal.hide();
        Swal.fire({
            icon: 'success',
            title: isEditing ? 'Updated!' : 'Added!',
            text: isEditing ? 'Contact has been updated.' : 'Contact added successfully!'
        });

    }else {
        Swal.fire({
            icon: 'error',
            title: 'Oops..',
            text: 'Please fill all required fields correctly!'
        });
    }
}




function clearForm() {
    userName.value = "";
    userPhone.value = "";
    userEmail.value = "";
    userAddress.value = "";
    userCategory.value = "";
    userNotes.value = "";
    userFavorite.checked = false; 
    userEmergency.checked = false;


    userName.classList.remove("is-valid");
    userPhone.classList.remove("is-valid");
    userEmail.classList.remove("is-valid");
    userAddress.classList.remove("is-valid");
    userCategory.classList.remove("is-valid");
    userNotes.classList.remove("is-valid");
};



function assignRandomColors() {
    var mycolor = ["#f39c12","#e74c3c","#EA0072","#3498db","#1abc9c","#7626FD","#e67e22"];
    for (var i = 0; i < usersList.length; i++) {
        usersList[i].color = mycolor[Math.floor(Math.random() * mycolor.length)];
    }
}





function displayUsers(element) {
    var box="";
    var text=element?element.value.toLowerCase():"";
    for(var i=0;i<usersList.length;i++){
        if(usersList[i].name.toLowerCase().includes(text) || usersList[i].phone.toLowerCase().includes(text) || usersList[i].email.toLowerCase().includes(text)){
            box+=`
                    <div class="col-12 col-md-6 col-xl-6">
                      <div class="inner">
                            <div class="mycard  bg-white rounded-4 mb-3">
                                <div class="my-top-card p-3 d-flex">
                                    <div class="mylogo position-relative">
                                        <span class="text-white bg-warning p-1 rounded-circle border border-white card-title-font position-absolute change-pos1" ${usersList[i].favorite === 'Yes' ? 'style="display: block;"' : 'style="display: none;"'}><i class="fa-solid fa-star"></i></span>
                                        <span class="text-white bg-danger p-1 rounded-circle border border-white card-title-font position-absolute change-pos2" ${usersList[i].emergency === 'Yes' ? 'style="display: block;"' : 'style="display: none;"'}><i class="fa-solid fa-heart-pulse"></i></span>
                                        <h5 class="fw-bold profile-pic2 rounded-4 p-1 text-white rounded-4 d-flex justify-content-center align-items-center" style="background-color: ${usersList[i].color};">${usersList[i].name.slice(0,2).toUpperCase()}</h5>
                                    </div>
                                    <div class="ms-3 mt-2">
                                    <h5 class="fw-bold me-3">${usersList[i].name}</h5>
                                    <p class="text-secondary"><span class="text-primary phone-bg p-1 rounded-2"><i class="fa-solid fa-phone"></i></span>${usersList[i].phone}</p>
                                    </div>
                                </div>
                                <div class="my-middle-card p-3 text-start">
                                    <p><span class="color-purple p-1 rounded-2 me-2"><i class="fa-solid fa-envelope"></i></span> ${usersList[i].email}</p>
                                    <p><span class="color-green p-1 rounded-2 me-2"><i class="fa-solid fa-location-dot"></i></span> ${usersList[i].address}</p>
                                    <div class="d-flex gap-2 my-2">
                                    <span class="mybadge rounded-2 px-2 py-1 fw-semibold text-primary phone-bg">${usersList[i].category}</span>
                                    <span class="text-danger p-1 rounded-2 card-title-font emrgency-bg" ${usersList[i].emergency === 'Yes' ? 'style="display: block;"' : 'style="display: none;"'}><i class="fa-solid fa-heart-pulse"></i> Emergency</span>
                                    </div>
                                </div>
                                <div class="my-bottom-card d-flex justify-content-between p-3 ">
                                    <div>
                                    <a href="tel:${usersList[i].phone}"><span class="color-green phone-hover p-2 rounded-2"><i class="fa-solid fa-phone"></i></span></a>
                                    <a href="mailto:${usersList[i].email}"><span class="color-purple email-hover p-2 rounded-2"><i class="fa-solid fa-envelope"></i></span></a>
                                    </div>
                                    <div class="text-secondary">
                                    <span class="p-2 star-logo rounded-2"
                                    style="${usersList[i].favorite === 'Yes' ? 'background:#fff3cd; color:#f1c40f; margin-right:5px;' : ''}" onclick="updateFavorite(${i})">
                                        <i class="ms-1 ${usersList[i].favorite === 'Yes' ? 'fa-solid' : 'fa-regular'} fa-star"></i>
                                    </span>
                                    <span class="p-2 heart-logo rounded-2"
                                    style="${usersList[i].emergency === 'Yes' ? 'background:#ffe6e9; color:#e74c3c;' : ''}" onclick="updateEmergency(${i})">
                                        <i class="ms-1 ${usersList[i].emergency === 'Yes' ? 'fa-solid fa-heart-pulse' : 'fa-regular'} fa-heart"></i>
                                    </span>
                                    <span class="p-2 pen-logo rounded-2 ms-2" onclick="editUser(${i})"><i class="fa-solid fa-pen"></i></span>
                                    <span class="p-2 delete-logo rounded-2" onclick="deleteUser(${i})"><i class="fa-solid fa-trash"></i></span>
                                    </div>
                                </div>
                            </div>
                      </div>
                    </div>
                    `;
        }
    }
    if(box){
        rowData.innerHTML=box;
    }else{
        rowData.innerHTML=`
        <div id="noContacts">
            <span><i class="fa-solid fa-address-book fa-2x text-secondary p-4 book-bg rounded-4"></i></span>
            <h6 class="fw-semibold mt-4">No Contacts Found</h6>
            <p class="text-secondary">Click "Add Contact" to get started</p>
        </div>`;
    }
};




function displayFavorites() {
    var favBox = "";
    for (var i = 0; i < usersList.length; i++) {
        if (usersList[i].favorite === "Yes") {
            favBox += `
            <div class="d-flex justify-content-between align-items-center p-3 rounded-4 mb-3 card-hover">
                <div class="d-flex align-items-center">
                    <h5 class="fw-bold profile-pic2 rounded-4 p-1 text-white rounded-4 d-flex justify-content-center align-items-center" style="background-color: ${usersList[i].color};">
                        ${usersList[i].name.slice(0,2).toUpperCase()}
                    </h5>
                    <div class="ms-2">
                        <p class="fw-bold m-0">${usersList[i].name}</p>
                        <p class="text-secondary m-0">${usersList[i].phone}</p>
                    </div>
                </div>
                 <a href="tel:${usersList[i].phone}"><span class="color-green p-2 rounded-2 card-badge-hover"><i class="fa-solid fa-phone"></i></span></a>
            </div>`;
        }
        
    }

    favCards.innerHTML = favBox || `<p class="text-center text-secondary">No Favorites Yet</p>`;
}



function displayEmergency() {
    var emergBox = "";
    for (var i = 0; i < usersList.length; i++) {
        if (usersList[i].emergency === "Yes") {
            emergBox += `
            <div class="d-flex justify-content-between align-items-center p-3 rounded-4 mb-3 card-hover2">
                <div class="d-flex align-items-center">
                    <h5 class="fw-bold profile-pic2 rounded-4 p-1 text-white rounded-4 d-flex justify-content-center align-items-center" style="background-color: ${usersList[i].color};">
                        ${usersList[i].name.slice(0,2).toUpperCase()}
                    </h5>
                    <div class="ms-2">
                        <p class="fw-bold m-0">${usersList[i].name}</p>
                        <p class="text-secondary m-0">${usersList[i].phone}</p>
                    </div>
                </div>
                <a href="tel:${usersList[i].phone}"><span class="p-2 rounded-2 card-badge-hover2" ><i class="fa-solid fa-phone"></i></span></a>
            </div>`;
        }
    }

    emergCards.innerHTML = emergBox || `<p class="text-center text-secondary">No Emergency Contacts</p>`;
}


//-----------------------------Delete user----------------------------------------

function deleteUser(index) {
    Swal.fire({
        title: 'ru sure?',
        text: "This contact will be deleted!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, delete it!'
    }).then(function(result) {  
        if (result.isConfirmed) {
            usersList.splice(index, 1);
            localStorage.setItem("users", JSON.stringify(usersList));

            displayUsers();
            updateCounters();
            displayFavorites();
            displayEmergency();

            Swal.fire({
                icon: 'success',
                title: 'Deleted!',
                text: 'Contact has been deleted.'
            });
        }
    });
}


//-----------------------------Update put data in modal----------------------------------------

function editUser(index){
    globalIndex = index;
    userName.value = usersList[index].name;
    userPhone.value = usersList[index].phone;
    userEmail.value = usersList[index].email;
    userAddress.value = usersList[index].address;
    userCategory.value = usersList[index].category;
    userNotes.value = usersList[index].notes;
    userFavorite.checked = usersList[index].favorite === "Yes";
    userEmergency.checked = usersList[index].emergency === "Yes";

    isEditing = true;
    modal.show();
}


//-----------------------------put data in card after editing----------------------------------------

function editItem() {
    usersList[globalIndex].name = userName.value;
    usersList[globalIndex].phone = userPhone.value;
    usersList[globalIndex].email = userEmail.value;
    usersList[globalIndex].address = userAddress.value;
    usersList[globalIndex].category = userCategory.value;
    usersList[globalIndex].notes = userNotes.value;
    usersList[globalIndex].favorite = userFavorite.checked ? "Yes" : "No";
    usersList[globalIndex].emergency = userEmergency.checked ? "Yes" : "No";

    displayUsers();
    localStorage.setItem("users", JSON.stringify(usersList));
    clearForm();
    updateCounters();
    displayFavorites();
    displayEmergency();
};




//-----------------------------Update counters and add in fav and emerg cards ----------------------------------------

function updateCounters() {
    var total = usersList.length; 
    var fav = 0;
    var emerg = 0;
    totalCards.textContent = total;

    for (var i = 0; i < usersList.length; i++) {
        if (usersList[i].favorite === "Yes") fav++;
        if (usersList[i].emergency === "Yes") emerg++;
    }

    totalContacts.innerHTML = total;
    totalFavorite.innerHTML = fav;
    totalEmergency.innerHTML = emerg;
    localStorage.setItem("users", JSON.stringify(usersList));
}


//-----------------------------Update favorite btn----------------------------------------

function updateFavorite(index){
    usersList[index].favorite=usersList[index].favorite==="Yes"?"No":"Yes";  
    localStorage.setItem("users",JSON.stringify(usersList));
    displayUsers();
    updateCounters();
    displayFavorites();
}


//-----------------------------Update emergency btn----------------------------------------

function updateEmergency(index){
    usersList[index].emergency=usersList[index].emergency==="Yes"?"No":"Yes";
    localStorage.setItem("users",JSON.stringify(usersList));
    displayUsers();
    updateCounters();
    displayEmergency();
}