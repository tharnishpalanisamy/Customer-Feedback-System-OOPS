import { API } from "./api.js";
import { CurrentUser } from "./CurrentUser.js";


//toaster
toastr.options = {
    closeButton: true,
    progressBar: true,
    positionClass: "toast-bottom-right",
    timeOut: 3000
};

//getting the user 
let user = JSON.parse(localStorage.getItem('user')) || ''

//loading the details 
CurrentUser.loadDetails()

//loading the statistics 

CurrentUser.fetchProfileStatistics()

//edit elements
let editName = document.getElementById('editName') 
let editEmail = document.getElementById('editEmail') 
let editPhone = document.getElementById('editPhone') 
//loading values in the modal 
async function loadUserDetails(){
    let data = await CurrentUser.fetchUserData() 
    editName.value = data.name 
    editEmail.value = data.email 
    editPhone.value = data.phone 

}
loadUserDetails()

//saving edit 
let saveBtn = document.getElementById('saveBtn') 
saveBtn.addEventListener('click' , async function(){
    try{
        let newName = editName.value 
        let newEmail = editEmail.value 
        let newPhone = editPhone.value 

        let valid = await CurrentUser.editUser(newName , newEmail , newPhone)
        

        //dismissing the modal 
        if(valid) {
        let modalElement = document.getElementById('editUserModal') 
        let modal = bootstrap.Modal.getInstance(modalElement)
        modal.hide()
        }
    }
    catch(error){
        console.log(error);
    }
})

//logout 
let logoutBtn = document.getElementById('logoutBtn') 
logoutBtn.addEventListener('click' , async function(){
    Swal.fire({
                title: "Are you sure?",
                text: "Do you want Logout ?",
                icon: "warning",
                showCancelButton: true,
                reverseButtons: true, 
                confirmButtonColor: "#d33", 
                cancelButtonColor:"#3085d6",
                confirmButtonText: "Yes, Logout!"
            }).then( (result) => {
                if (result.isConfirmed) {
                    document.querySelector('.logout-text').classList.add('d-none') 
                    document.querySelector('.logout-spinner').classList.remove('d-none') 
                    logoutBtn.disabled = true  
                    localStorage.removeItem('user')
                    localStorage.removeItem('theme')
                    setTimeout(() => {
                        Swal.fire({
                        title: "Logged Out!",
                        text: "The user has been logged out.",
                        icon: "success"
                    });
                    }, 1000);

                    setTimeout(() => {
                        document.querySelector('.logout-text').classList.remove('d-none') 
                        document.querySelector('.logout-spinner').classList.add('d-none') 
                        logoutBtn.disabled = false
                        window.location.href = './login.html'
                    }, 2000);
                    
                    
                }
            });    
        }
)