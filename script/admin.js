import { API } from './api.js';  
import { User } from './classes/User.js';


//toaster
toastr.options = {
    closeButton: true,
    progressBar: true,
    positionClass: "toast-bottom-right",
    timeOut: 3000
};


//getting the user
let user = JSON.parse(localStorage.getItem('user')) || '' 
if(!user){
    window.location.href = './login.html'
}

let CurrentUser = new User(user.id , user.name , user.role , user) 


//fetching the statistics for dashboard 

async function displayStatistics(){
    try{
        let statistics = await CurrentUser.fetchStatistics() 

        //puting the values
        document.getElementById('totalFeedback').innerText = statistics.count  
        document.getElementById('pendingCount').innerText = statistics.pending 
        document.getElementById('respondedCount').innerText = statistics.responded 
        document.getElementById('averageRating').innerText = statistics.avgRating.toFixed(1) 

        document.querySelector('.count').innerText = statistics.pending
        document.querySelector('.toastCount').innerText = `👋 Welcome back, Admin! There are ${statistics.pending} feedbacks Waiting to be reviewed`
        
    }
    catch(error){
        console.log('error'); 
        toastr.error('Something Went Wrong !')   
    }
}

displayStatistics()


//admin dashboard table 
//Creating feedback
function createFeedback(feedbacks){
    let table = document.querySelector('.table') 
    let body = table.querySelector('tbody') 
    body.innerHTML = "" 
    if (feedbacks.length === 0) {
        body.innerHTML = `
            <tr>
                <td colspan="10" class="text-center py-5 text-secondary">
                    <i class="bi bi-inbox fs-1 d-block mb-2"></i>
                    No feedback found.
                </td>
            </tr>
        `;
        return;
    }
    
    feedbacks.forEach((feedback,index) =>{
        let createdDate = new Date(feedback.createdOn) 
        let n =  Number(feedback.rating)
        
        let stars = '' 
        for(let i = 1 ; i<= n ; i++){
            stars += '⭐'
        }
        
        
        body.innerHTML += `
        <tr>
            <td>${feedback.title}</td>
            <td>${feedback.username}</td>
            <td class = '${feedback.department}'>${feedback.department}</td>
            <td>${stars}</td>
            <td class = '${feedback.status}'>${feedback.status}</td>
            <td class="text-center">
                <button title = 'View' class="btn btn-sm btn-primary viewBtn" data-id = ${feedback.id}  data-bs-toggle="modal" data-bs-target="#viewFeedbackModal" >
                    <i class="bi bi-eye me-1" title = 'View'></i> View
                </button>
            </td>
        </tr>
        `
    })
}

async function displayLatestFeedback(){
    try{
        let feedbackData = await fetch(`${API}/feedback`) 
        let data = await feedbackData.json() 
        data.sort((a,b) => new Date(b.createdOn) - new Date(a.createdOn)) 
        data = data.splice(0,5) 
        createFeedback(data)
    }
    catch(error) {
        console.log(error);
        toastr.error('Something went wrong')
    }
}

displayLatestFeedback()



//modal elements
let modalName = document.querySelector('.modalName') 
let modalRating = document.querySelector('.modalRating') 
let modalDate = document.querySelector('.modalDate') 
let modalFeedback = document.querySelector('.modalFeedback')
let title = document.querySelector('.title')

let currentFeedback ; 

document.addEventListener('click' , async function(event){
    if(event.target.classList.contains('viewBtn')) {
        try{
            currentFeedback = event.target.dataset.id ; 
            let feedbackData = await fetch(`${API}/feedback/${currentFeedback}`) 
            let data = await feedbackData.json()             
            modalName.innerText = data.username 
            let stars = '' 
            let n = Number(data.rating) 
            for(let i = 1 ; i <= n ; i++) {
                stars += '★'
            }
            let diff = 5 - n 
            let remainingStars = ""
            for (let i = 1 ; i <= diff ; i++) {
                remainingStars += '★'
            }

            modalRating.innerHTML = `<p>${stars}<span class = "text-secondary" >${remainingStars}</span></p>`

            let date = new Date(data.createdOn) 
            modalDate.innerText = `${date.getDate()} ${date.toLocaleString('default', { month: 'short' })} ${date.getFullYear()}` 

            modalFeedback.innerText = data.feedback
            title.innerText = data.title
        }
        catch(error){
            console.log(error); 
            toastr.error('something Went Wrong')
        }
    }
    else if(event.target.classList.contains('logoutBtn')) {
        Swal.fire({
            title: "Are you sure?",
            text: "Do you want Logout ?",
            icon: "warning",
            showCancelButton: true,
            reverseButtons: true, // Confirm button moves to the right
            confirmButtonColor: "#d33", 
            cancelButtonColor:"#3085d6",
            confirmButtonText: "Yes, Logout!"
        }).then( (result) => {
            if (result.isConfirmed) {
                localStorage.removeItem('user')
                localStorage.removeItem('theme')
                document.querySelectorAll('.logout-text').forEach(el => el.classList.add('d-none')  )
                document.querySelectorAll('.logout-spinner').forEach(el => el.classList.remove('d-none')  )
                document.querySelectorAll('.logoutBtn').forEach(el => el.disabled = true  )

                setTimeout(() => {
                    Swal.fire({
                    title: "Logged Out!",
                    text: "You have been logged out.",
                    icon: "success"
                }, 1000);
                });
                setTimeout(() => {
                    document.querySelectorAll('.logout-text').forEach(el => el.classList.remove('d-none')  )
                    document.querySelectorAll('.logout-spinner').forEach(el => el.classList.add('d-none')  )
                    document.querySelectorAll('.logoutBtn').forEach(el => el.disabled = false  )
                    window.location.href = './login.html'
                }, 2000);
                
            }
        });    
    }
})



//rating distribution 





CurrentUser.calculateDistribution()


//dynamic filtering 

//view 

let pendingView = document.getElementById('pendingView') 
pendingView.addEventListener('click' , function(){
    localStorage.setItem('status' , 'Pending') 
    window.location.href = './adminfeedback.html'
})


let respondedView = document.getElementById('respondedView') 
respondedView.addEventListener('click' , function(){
    localStorage.setItem('status' , 'Responded') 
    window.location.href = './adminfeedback.html'
})

let averageRatingView = document.getElementById('averageRatingView') 
averageRatingView.addEventListener('click' , function(){
    let rating = document.getElementById('averageRating')
    localStorage.setItem('rating' , rating.textContent)
    window.location.href = './adminfeedback.html'
})


if(localStorage.getItem('showToast')) {
    const toastElement = document.getElementById("welcomeToast");

    const toast = new bootstrap.Toast(toastElement, {
        autohide: true,
        delay: 5000
    });

    toast.show();
    localStorage.removeItem('showToast')
}