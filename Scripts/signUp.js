const Eye1 = document.querySelector("#Eye1");
const Eye2 = document.querySelector("#Eye2");
const passwordup = document.querySelector("#passwordup");
const ConfirmPassword = document.querySelector("#ConfirmPassword");
const createAccountBtn = document.querySelector("#createAccountBtn");
const userNameVal = document.querySelector('#userName')
let toggleVar1 = false;
const toogleFunction1 = () => {
  toggleVar1 = !toggleVar1;
};
let toggleVar = false;
const toogleFunction = () => {
  toggleVar = !toggleVar;
};

const signUpObject = {
  userName: "",
  password: "",
};
const signUpArray = JSON.parse(localStorage.getItem('userArray')) || [];

let passwordVal = passwordup.value;
let ConfirmPasswordVal = ConfirmPassword.value;

const checkMultiUser = (deepCopy) =>{
    const userFounded = signUpArray.find(user => user.userName===deepCopy.userName && user.password === deepCopy.user )
    if(userFounded){
      alert('User Already Exist')
        return
    }
}

const signUpFunc = () => {
  let passwordVal = passwordup.value;
  let ConfirmPasswordVal = ConfirmPassword.value;
  if (passwordVal !== ConfirmPasswordVal) {
    alert("Your passwords are not same");
    return;
  }
  if(userNameVal.value===''){
    alert('Plz Enter a user name ')
    return
  }
  signUpObject.userName=userNameVal.value
  signUpObject.password=passwordVal
  const deepCopy = JSON.parse(JSON.stringify(signUpObject))
  checkMultiUser(deepCopy)
  console.log(deepCopy)
  signUpArray.push(deepCopy)
  localStorage.setItem('userArray',JSON.stringify(signUpArray))
  console.log(signUpArray)
  userName.value=''
  passwordup.value=''
  ConfirmPassword.value=''
};


createAccountBtn.addEventListener("click", signUpFunc);

Eye1.addEventListener("click", () => {
  toogleFunction1();
  if (toggleVar1) {
    // console.log('working')
    Eye1.innerHTML = "";
    Eye1.innerHTML = '<img src="./assets/view.png"  alt="" />';
    passwordup.type = "text";
  } else {
    Eye1.innerHTML = "";
    Eye1.innerHTML = '<img src="./assets/hidden.png"  alt="" />';
    passwordup.type = "password";
    // toogleFunction1()
  }
});
Eye2.addEventListener("click", () => {
  toogleFunction();
  if (toggleVar) {
    // console.log('working')
    Eye2.innerHTML = "";
    Eye2.innerHTML = '<img src="./assets/view.png"  alt="" />';
    ConfirmPassword.type = "text";
  } else {
    Eye2.innerHTML = "";
    Eye2.innerHTML = '<img src="./assets/hidden.png"  alt="" />';
    ConfirmPassword.type = "password";
    // toogleFunction()
  }
});
