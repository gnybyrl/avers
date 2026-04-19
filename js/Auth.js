let username = document.getElementById("username");
let password = document.getElementById("password");
let error = document.getElementById("error");

let user = "admin@admin";
let pass = "admin123";
function loginol() {
    error.innerHTML = "";
     if (username.value === user && password.value == pass) {
    window.location.href = "page/Dashboard.htm";
  } else {
    
    error.innerHTML = `
          <div id="alertBox" class="bg-red-100 text-red-800 p-4 rounded-lg flex items-center justify-center animate__animated animate__backInDown" role="alert">
            <span class="font-semibold text-[15px] inline-block mr-4">Xəta!</span>
            <span class="block text-sm font-medium sm:inline max-sm:mt-2">Daxil edilən məlumat yanlışdır.</span>
        </div>
    `;
  }
    setTimeout(() => {
      error.innerHTML = "";
    }, 3000);
}
function showPassword() {
  password.type === "password"
    ? (password.type = "text")
    : (password.type = "password");
}
