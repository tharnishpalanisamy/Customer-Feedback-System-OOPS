import { API } from '../api.js';

export class Feedback{
    constructor(){
    } 

    async fetchAllFeedbacks(){
        let feedbacksData = await fetch(`${API}/feedback`) 
        let feedbacks = await feedbacksData.json() 

        return feedbacks 
    }

    async fetchUserFeedbacks(userId) {
        let FeedbackData = await fetch(`${API}/feedback?userId=${userId}`) 
        let userFeedbacks = await FeedbackData.json()

        return userFeedbacks
    }

    async fetchRecentFeedbacks(){
        let feedbacks = await this.fetchAllFeedbacks() 
        feedbacks.sort((a,b) => new Date(b.createdOn) - new Date(a.createdOn)) 
        this.createRecentFeedback(feedbacks.slice(0,5))
    }



    createRecentFeedback(feedbacks){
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

    createFeedback(feedbacks , currentPage , items = 10){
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
            <td>${((currentPage - 1 ) * items ) + index+1}</td>
            <td>${feedback.title}</td>
            <td>${feedback.username}</td>
            <td class = '${feedback.department}'>${feedback.department}</td>
            <td>${stars}</td>
            <td>${createdDate.getDate()}-${createdDate.getMonth()+1}-${createdDate.getFullYear()}</td>
            <td class = '${feedback.status}'>${feedback.status}</td>
            <td>
                <i class="bi bi-eye-fill active viewBtn fs-5" title="View" data-id = ${feedback.id} data-bs-toggle="modal" data-bs-target="#viewFeedbackModal"></i>

                <i class="bi bi-pencil-square fs-5 ms-3 ${feedback.status =='Pending' ?
                     'text-success responseBtn' : 'blocked'}
                 title="Respond"  data-id = ${feedback.id} 
                 ${feedback.status =='Pending' ? ' data-bs-toggle="modal" data-bs-target="#respondModal"' : ''} ></i>
            </td>
        </tr>
        `
    })
    }
}