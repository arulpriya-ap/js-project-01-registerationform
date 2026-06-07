var nameinput = document.getElementById("nameinput")
var nameerrormessage = document.getElementById("nameerrormessage")
var emailinput = document.getElementById ("emailinput")
var emailerrormessage = document.getElementById("emailerrormessage")
var passwordinput = document.getElementById ("passwordinput")
var passworderrormessage = document.getElementById("passworderrormessage")
var registerbtn = document.getElementById("registerbtn")

registerbtn.disabled = true
registerbtn.style.opacity = 0.5
registerbtn.style.cursor = "not-allowed"

nameinput.addEventListener("keyup", function(){

if (nameinput.value == "")
{
nameerrormessage.textContent="The name filed should not be empty. please enter your name."
nameinput.style.border = "2px solid red"
}   
else{
       nameerrormessage.textContent=""
       nameinput.style.border = "2px solid green"
}
registerbutton()

})

emailinput.addEventListener("keyup", function(){
    if(emailinput.value.includes("@") && emailinput.value.includes(".")){
        emailerrormessage.textContent=""
        
        emailinput.style.border = "2px solid green"
    }
    else
        {
emailerrormessage.textContent="Please enter a valid email ID"
emailinput.style.border = "2px solid red"
    }
    registerbutton()
})
passwordinput.addEventListener("keyup", function(){
if(passwordinput.value.length>=6){
    passworderrormessage.textContent =""
    passwordinput.style.border ="2px solid green"
}else{
    passworderrormessage.textContent ="Invalid Password. Password must contain minimum 6 character"
    passwordinput.style.border ="2px solid red"
}
registerbutton()
})

function registerbutton()
{
    if (nameinput.value != "" && emailinput.value.includes("@") && emailinput.value.includes(".") && passwordinput.value.length>=6)
    {
        registerbtn.disabled = false
        registerbtn.style.opacity = "1"
    registerbtn.style.cursor = "pointer"
    }
    else
    {
        registerbtn.disabled = true
          registerbtn.style.opacity = "0.5"
    registerbtn.style.cursor = "not-allowed"
    }

    }


