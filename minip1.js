const form=document.querySelector('form');

const username_input=document.getElementById("username-input");
const email_input=document.getElementById("email-input");
const password_input=document.getElementById("password-input");
const repeat_password_input=document.getElementById("repeat-password-input");
const error_message=document.getElementById("error-message");

form.addEventListener('submit',(e)=>{
    let errors=[]
    if(firstname_input){
        errors=getSignupFormErrors(firstname_input.value,email_input.value,username_input.value,password_input.value,repeat_password_input.value);
    }
    else{
        errors=getLoginFormErrors(email_input.value,password_input.value);
    }
    if(errors.length>0){
        e.preventDefault();
        error_message.innerText=errors.join('. ');
        // alert(errors.join('\n'));
    }
})
function getSignupFormErrors(firstname,email,username,password,repeat_password){
    let errors=[]
    if(username===''||username==null){
        errors.push("Username cannot be empty");
        username_input.parentElement.classList.add('incorrect');
    }
    if(email===''||email==null){
        errors.push("Email cannot be empty");
        email_input.parentElement.classList.add('incorrect');
    }
    if(password===''||password==null){
        errors.push("Password cannot be empty");
        password_input.parentElement.classList.add('incorrect');
    }
    if(repeat_password===''||repeat_password==null){
        errors.push("Repeat password cannot be empty");
        repeat_password_input.parentElement.classList.add('incorrect');
    }
    if(password.length<8){
        errors.push("Password must be at least 8 characters long");
        password_input.parentElement.classList.add('incorrect');
    }
    if(password!==repeat_password){
        errors.push("Passwords do not match");
        password_input.parentElement.classList.add('incorrect');
        repeat_password_input.parentElement.classList.add('incorrect');
    }
    return errors;
}
const allInput=[username_input,email_input,password_input,repeat_password_input]
allInput.forEach(input=>{
        input.addEventListener('input',()=>{
            if(input.parentElement.classList.remove('incorrect')){;

            input.parentElement.classList.remove('incorrect');
            error_message.innerText='';
        }
    })
})



