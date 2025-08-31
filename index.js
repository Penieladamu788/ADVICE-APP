const adviceId = document.querySelector('#advice');
const adviceText = document.querySelector('#advicetext');
const btn = document.querySelector('#btn');


function getAdvice() {
    fetch('https://api.adviceslip.com/advice').then(reponse => {

        return reponse.json();

    }).then(adviceData => {
        const adviceNum = adviceData.slip.id;
        const advice = adviceData.slip.advice;

        adviceId.textContent = adviceNum;
        adviceText.innerHTML = advice;
    }).catch(error => {
        console.log(error);
    })
}

btn.addEventListener('click', function () {
    getAdvice();
})