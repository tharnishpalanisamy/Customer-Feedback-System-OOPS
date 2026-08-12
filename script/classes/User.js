import { API } from '../api.js';
import { Feedback } from './Feedback.js';

export class User{
    constructor(id , name , role , data){
        this.id = id ; 
        this.name = name ; 
        this.role = role ;
        this.feedback = new Feedback() 
    } 

    async fetchStatistics(){
        if(this.role == 'User') {
            let feedbacks = await this.feedback.fetchUserFeedbacks(this.id) 

            let count = feedbacks.length 
            let totalRating = 0 
            let responded = 0 
            feedbacks.forEach(feedback => { 
                totalRating+= Number(feedback.rating)
                if(feedback.status == 'Responded') {
                    responded ++  
                }
            })
            let avgRating = totalRating / count 
            let responseRate = responded / count * 100  

            return {count , responded , avgRating , responseRate}
        } 
        else if(this.role == 'Admin') {
            let feedbacks = await this.feedback.fetchAllFeedbacks() 

            let count = feedbacks.length 
            let pending ;  
            let responded = 0 
            let totalRating = 0  
            let avgRating 
            feedbacks.forEach(feedback =>{ 
                totalRating += Number(feedback.rating)
                if(feedback.status == 'Responded' ) { 
                    
                    responded ++ 
                } 
            }) 
            pending  = count - responded   
            avgRating = totalRating / count 

            return {count , pending , responded , avgRating}

        }
    } 

    async submitFeedback(feedbackData) {
        await fetch(`${API}/feedback`, {
            method:'POST' , 
            headers:{
                'Content-type' : 'application/json'
            } , 
            body:JSON.stringify(feedbackData)
        }) 
    }



    async calculateDistribution(){
    try{
        let feedbacks = await this.feedback.fetchAllFeedbacks()
        let five = 0 
        let four = 0 
        let three  = 0
        let two = 0 
        let one = 0 
        let n = feedbacks.length
        let health = 0 
        let healthCount = 0 
        let administration = 0 
        let administrationCount = 0 
        let lawAndOrder = 0 
        let lawCount = 0 
        let infrastructure = 0 
        let infraCount = 0 


        feedbacks.forEach(feedback => {
            if(feedback.rating == 5) {
                five ++
            }
            else if(feedback.rating == 4) {
                four ++
            }
            else if(feedback.rating == 3) {
                three ++
            }
            else if(feedback.rating == 2 ) {
                two ++
            }
            else if(feedback.rating == 1 ) {
                one ++
            }

            //for avg rating dept wise
            if(feedback.department == 'Administration') {
                administration += Number(feedback.rating)
                administrationCount ++
            }
            else if(feedback.department == 'Infrastructure') {
                infrastructure += Number(feedback.rating)
                infraCount++
            }
            else if(feedback.department == 'Law and Order') {
                lawAndOrder += Number(feedback.rating)
                lawCount ++
            }
            else if(feedback.department == 'Health Care') {
                health += Number(feedback.rating)
                healthCount ++
            }

        })

            
        //count  
        document.querySelector('.totalFeedbackCount').innerText = `(Total Feedback - ${n})`
        document.querySelector('.fiveCount').innerText = `(${five})` 
        document.querySelector('.fourCount').innerText = `(${four})` 
        document.querySelector('.threeCount').innerText = `(${three})` 
        document.querySelector('.twoCount').innerText = `(${two})` 
        document.querySelector('.oneCount').innerText = `(${one})` 

        //2nd chart counts 
        document.querySelector('.healthCount').innerText = `(${healthCount})`
        document.querySelector('.infrastructureCount').innerText = `(${infraCount})`
        document.querySelector('.lawAndOrderCount').innerText = `(${lawCount}`
        document.querySelector('.administrationCount').innerText = `(${administrationCount})`
        document.querySelector('.overallCount').innerText = `(${n})`  
        let max = Math.max(five, four, three, two, one);

        five = (five/max) * 100 
        four = (four/max)  * 100 
        three = (three / max )  * 100 
        two = (two /max)  * 100 
        one = (one /max)  * 100 
        
        document.querySelector('.fiveStar').style.width = `${five}%`
        document.querySelector('.fourStar').style.width = `${four}%`
        document.querySelector('.threeStar').style.width = `${three}%`
        document.querySelector('.twoStar').style.width = `${two}%`
        document.querySelector('.oneStar').style.width = `${one}%`

        
        //dept wise average rating 
        document.querySelector('.healthCareWidth').style.width = `${((health / healthCount)/5)*100}%`
        document.querySelector('.infrastructureWidth').style.width = `${((infrastructure / infraCount)/5)*100}%`
        document.querySelector('.lawAndOrderWidth').style.width = `${((lawAndOrder / lawCount)/5)*100}%`
        document.querySelector('.administrationWidth').style.width = `${((administration / administrationCount)/5)*100}%`
        document.querySelector('.overallWidth').style.width = `${(((health + infrastructure + lawAndOrder + administration)/n)/5)*100}%`
        

        //inside progress bar
        document.querySelector('.healthCareWidth').textContent = `${(health / healthCount).toFixed(1)} ★`;
        document.querySelector('.infrastructureWidth').textContent = `${(infrastructure / infraCount).toFixed(1)} ★`;
        document.querySelector('.lawAndOrderWidth').textContent = `${(lawAndOrder / lawCount).toFixed(1)} ★`;
        document.querySelector('.administrationWidth').textContent = `${administration / administrationCount ? (administration / administrationCount).toFixed(1) + '★':''} `;
        document.querySelector('.overallWidth').textContent = `${((health + infrastructure + lawAndOrder + administration) / n).toFixed(1)} ★`;
    }
    catch(error){
        console.log(error); 
        toastr.error('Something went Wrong')
        
    }
}


}