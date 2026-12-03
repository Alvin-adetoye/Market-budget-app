const userInfo = JSON.parse(localStorage.getItem("info")) || []
const currentUser = JSON.parse(localStorage.getItem("currentUser"))

function signUp() {
  let fullName = document.getElementById("fullName").value
  let email = document.getElementById("email").value
  let password = document.getElementById("password").value
  let confirmPassword = document.getElementById("confirmPassword").value
  let errorMsg = document.getElementById("errorMsg")

  if (!fullName.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
    errorMsg.innerHTML = `All inputs are required`
    setTimeout(() => {
      errorMsg.innerHTML = ""
    }, 3000);
    // alert("Error")
  } else if (confirmPassword !== password) {
    errorMsg.innerHTML = `Passowrd doesn't match`
    setTimeout(() => {
      errorMsg.innerHTML = ""
    }, 3000);
  } else {
    let info = {
      fullName,
      email,
      password
    }
    const found = userInfo.find(person => person.email === email)
    if (found) {
      errorMsg.innerHTML = `This email already exists`
      setTimeout(() => {
        errorMsg.innerHTML = ""
      }, 3000);
    } else {
      userInfo.push(info)
      // console.log(userInfo);
      localStorage.setItem('info', JSON.stringify(userInfo))
      localStorage.setItem("currentUser", JSON.stringify(info))
      window.location.href = "dashboard.html"
      // display()
      document.getElementById("fullName").value = ""
      document.getElementById("email").value = ""
      document.getElementById("password").value = ""
      document.getElementById("confirmPassword").value = ""
    }
  }

}

// function display() {
//   let displayArea = document.getElementById("display")
//   displayArea.innerHTML = ""
//   for (let index = 0; index < userInfo.length; index++) {
//     const element = userInfo[index];
//     displayArea.innerHTML += `<p>Welcome ${element.fullName}</p>`
//   }
// }

function signIn() {
  let email = document.getElementById("email").value
  let password = document.getElementById("password").value
  let errorMsg = document.getElementById("errorMsg")

  if (!email.trim() || !password.trim()) {
    errorMsg.innerHTML = `All inputs are required`
    setTimeout(() => {
      errorMsg.innerHTML = ""
    }, 3000);
    // alert("Error")
  } else {
    const found = userInfo.find(person => person.email === email)

    if (found) {
      if (found.password === password) {
        localStorage.setItem("currentUser", JSON.stringify(found))
        setTimeout(() => {
          window.location.href = "dashboard.html"
        }, 3000);
      } else {
        errorMsg.innerHTML = `Incorrect Password`
        setTimeout(() => {
          errorMsg.innerHTML = ""
        }, 3000);
      }
    } else {
      errorMsg.innerHTML = `Account doesnt exist`
      setTimeout(() => {
        errorMsg.innerHTML = ""
      }, 3000);
    }
  }
}

// function signIn() {


//   if
// }
// windows.location.href