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
        let userFeedbacks = await feedbacksData.json 

        return userFeedbacks
    }

        async fetchRecentTasks(){
            let feedbacks = await this.fetchAllFeedbacks() 
            feedbacks.sort((a,b) => new Date(b.createdOn) - new Date(a.createdOn)) 
            return feedbacks.slice(0,5)
        }
}