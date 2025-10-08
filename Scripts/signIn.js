const Eye1 = document.querySelector('#Eye1')
const PasswordIn = document.querySelector('#PasswordIn')
const userNameIn = document.querySelector('#userNameIn')
const signBtn = document.querySelector('#signBtn')

let toggleVar1 = false
const toogleFunction1 = ()=>{
    toggleVar1=!toggleVar1
}
const userArry = JSON.parse(localStorage.getItem('userArray'))

const userValidation = () =>{
    if(!(userNameIn.value&&PasswordIn.value)){
        alert('Enter your Info')
        return
    }
    const userFounded = userArry.find(user => user.userName===userNameIn.value && user.password === PasswordIn.value )
    if(userFounded){
        console.log('worked founded')
        window.location.href='/home.html'
    }
    else{
        alert('User Not Founded')
        return
    }
}

signBtn.addEventListener('click',userValidation)
Eye1.addEventListener('click',()=>{
    toogleFunction1()
    if(toggleVar1){
        // console.log('working')
        Eye1.innerHTML=''
        Eye1.innerHTML = '<img src="./assets/view.png"  alt="" />'
        PasswordIn.type = 'text'
    }
    else{
       Eye1.innerHTML=''
        Eye1.innerHTML = '<img src="./assets/hidden.png"  alt="" />'
        PasswordIn.type = 'password'
        // toogleFunction1()
    }
})