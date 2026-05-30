const accountbtn = document.querySelector(".account")
const searchinput = document.querySelector(".search")
const container = document.querySelector(".feed")
const overlay = document.querySelector(".overlay")
const logInModal = document.querySelector(".login-modal")
const usernameinput = document.querySelector(".username")
const loginbtn = document.querySelector(".login")

let currentUsername = localStorage.getItem("username") || "guest"

accountbtn.addEventListener("click", function() {
    if (currentUsername !== "guest") {
        window.location.href = "dashboard.html"
        return
    }
    overlay.style.display = "block"
    logInModal.style.display = "block"
})

loginbtn.addEventListener("click", function() {
    const savedUsername = localStorage.getItem("username")
    
    if (savedUsername && savedUsername !== "guest") {
        alert(`You are already logged in as "${savedUsername}"`)
        window.location.href = "dashboard.html"
        return
    }
    
    const usernameValue = usernameinput.value.trim()
    
    if (usernameValue === "") {
        alert("Please enter a username")
        return
    }
    
    currentUsername = usernameValue
    localStorage.setItem("username", currentUsername)
    
    const colors = ["#667eea", "#764ba2", "#f093fb", "#4facfe", "#43e97b", "#fa709a", "#fee140", "#30cfd0"]
    const userProfileColor = colors[Math.floor(Math.random() * colors.length)]
    localStorage.setItem("userProfileColor", userProfileColor)
    
    overlay.style.display = "none"
    logInModal.style.display = "none"
    usernameinput.value = ""
    
    accountbtn.textContent = currentUsername.toUpperCase()
    
    alert("Welcome " + currentUsername + "!")
    window.location.href = "dashboard.html"
})

overlay.addEventListener("click", function() {
    overlay.style.display = "none"
    logInModal.style.display = "none"
})

// فقط نمایش پیام خوش آمدگویی - بدون هیچ ارتباطی با پست‌ها
if (container) {
    container.innerHTML = `
        <div style="text-align: center; padding: 80px 20px; background: rgba(255,255,255,0.95); border-radius: 20px; margin-top: 50px;">
            <div style="font-size: 64px; margin-bottom: 20px;">📱</div>
            <h2 style="color: #667eea; margin-bottom: 10px;">Welcome to Social Feed</h2>
            <p style="color: #666; margin-bottom: 20px;">This is the public feed page.</p>
            <p style="color: #999;">Posts are managed from the <strong>Dashboard</strong> page.</p>
            <button onclick="window.location.href='dashboard.html'" style="margin-top: 20px; padding: 10px 30px; background: linear-gradient(135deg, #667eea, #764ba2); color: white; border: none; border-radius: 25px; cursor: pointer; font-size: 16px;">
                Go to Dashboard →
            </button>
        </div>
    `
    
    container.style.display = "flex"
    container.style.justifyContent = "center"
    container.style.alignItems = "center"
    container.style.minHeight = "calc(100vh - 80px)"
}