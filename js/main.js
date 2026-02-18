                                   //  first the see some notes button 

document.getElementById("shownote").onclick=function(){
    document.querySelector(".messages").classList.toggle("show");
};
                                // we bring the audio and data keys in a variable
document.addEventListener("keypress",function(e){
    const code=e.keyCode;

    const audio = document.querySelector(`audio[data-key="${code}"]`);
                                    // for the anmiation 
    const animat= document.querySelector(`.key[data-key="${code}"]`);

    
    audio.currentTime = 0; // to rewind to the start
    audio.play();

    animat.classList.add('playing') // we add css

       setTimeout(function(){
        animat.classList.remove('playing');
       },100);
})

                             // to make it clickable by mouse


function cclick(element) {
    // 1. Get the code from the div that was clicked
    const code = element.getAttribute("data-key");

    // 2. Use your exact logic from the keyboard section
    const audio = document.querySelector(`audio[data-key="${code}"]`);
    const animat = document.querySelector(`.key[data-key="${code}"]`);

    
    audio.currentTime = 0; 
    audio.play();

    animat.classList.add('playing');

    setTimeout(function(){
        animat.classList.remove('playing');
    }, 100);
}
