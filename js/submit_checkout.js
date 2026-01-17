const scriptURL = "https://script.google.com/macros/s/AKfycbyTL7Nlq0Sc24By8zoi11tRitEP6IKk_9CIyCMuY2vQ5bY1z8jpl3jVfB_yCaTPzb-x9Q/exec";
let form = document.getElementById("form_contact");
form.addEventListener("submit" , (e) =>{
    e.preventDefault()
    fetch(scriptURL,{
        method: "POST",
        body: new FormData(form),
    })
    .then((response) =>{
        setTimeout(() => {
            localStorage.removeItem('cart');
            window.location.reload()
        },3000)
    })
    .catch((error) => console.error("error!",error.message))
})