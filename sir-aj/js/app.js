var counter = 0;

document.addEventListener('click', function() {
    counter++;
    document.getElementById('counter').textContent = counter;
});

if ("serviceWorker" in navigator) {
    window.addEventListener("load", function() {
        this.navigator.serviceWorker
        .register("/serviceWorker.js")
        .then(function(){
            console.log("Service Worker Registered");
        })
        .catch(function(){
            console.log("Service Worker Registration Failed",err);  
        })
    })
}