// انتخاب المان‌ها
const createpostBtn = document.querySelector(".add-post-btn")
const overlay = document.querySelector(".overlay")
const createPostModal = document.querySelector(".createpost-modal")
const titleinput = document.querySelector(".title")
const imageinput = document.querySelector(".fileinput")
const captioninput = document.querySelector(".caption")
const okayBtn = document.querySelector(".okay")
const postsGrid = document.getElementById("postsGrid")
const postCountSpan = document.getElementById("postCount")
const changeAvatarBtn = document.getElementById("changeAvatarBtn")
const avatarInput = document.getElementById("avatarInput")
const profileAvatar = document.getElementById("avatarImg")
const locationtext = document.querySelector(".location-text")
const locationBtn = document.querySelector(".edit-location-btn")
const profilename = document.getElementById("profileName")
const profilebio = document.getElementById("profileBio")
const nameinput = document.querySelector(".nameinput")
const bioinput = document.querySelector(".bioinput")
const okaymodalbtn = document.querySelector(".okaymodalbtn")
const namebioModal = document.querySelector(".nameAndBioModal")

let posts = JSON.parse(localStorage.getItem("posts")) || []
let currentUsername = localStorage.getItem("username") || "guest"
let userAvatar = localStorage.getItem("dashboardUserAvatar") || ""
let userName = localStorage.getItem("userName") || "enter"
let userBio = localStorage.getItem("userBio") || "enter"
let userlocation = localStorage.getItem("userlocation") || null

profilename.textContent = userName
profilebio.textContent = userBio

if (userlocation) {
    locationtext.textContent = `📍 ${userlocation}`
}

function updatePostCount() {
    if (postCountSpan) {
        postCountSpan.textContent = posts.length
    }
}

function escapeHtml(text) {
    if (!text) return ""
    const div = document.createElement('div')
    div.textContent = text
    return div.innerHTML
}

function renderPosts() {
    if (!postsGrid) return
    postsGrid.innerHTML = ""  
    
    if (posts.length === 0) {
        postsGrid.innerHTML = `<div class="empty-posts">No posts yet. Click the + button to create your first post!</div>`
        updatePostCount()
        return
    }
    
    posts.forEach((post) => { 
        const postCard = document.createElement("div")
        postCard.classList.add("post-card")  
        
        const heartIcon = post.liked ? "❤️" : "🤍"
        const heartColor = post.liked ? "color: #ff2a5e;" : ""
        
        postCard.innerHTML = `
            <img src="${post.img}" alt="post" class="post-image">
            <div class="post-info">
                <h4 class="post-title">${escapeHtml(post.title)}</h4>
                <p class="post-caption">${escapeHtml(post.caption)}</p>
                <div class="post-actions">
                    <button class="like-btn" data-id="${post.id}" style="background:none; border:none; cursor:pointer; display:flex; align-items:center; gap:5px;">
                        <span class="like-icon" style="${heartColor} font-size:20px;">${heartIcon}</span>
                        <span class="like-count" style="font-size:14px;">${post.likes}</span>
                    </button>
                </div>
                <div class="post-date">${new Date(post.id).toLocaleDateString()}</div>
            </div>
        `
        postsGrid.appendChild(postCard)
    })
    
    updatePostCount()
    
    document.querySelectorAll(".like-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation()
            const postId = parseInt(btn.getAttribute("data-id"))
            const post = posts.find(p => p.id === postId)
            if (post) {
                const likeIcon = btn.querySelector(".like-icon")
                const likeCount = btn.querySelector(".like-count")
                
                if (post.liked) {
                    likeIcon.textContent = "🤍"
                    likeIcon.style.color = ""
                    post.likes -= 1
                    post.liked = false
                } else {
                    likeIcon.textContent = "❤️"
                    likeIcon.style.color = "#ff2a5e"
                    post.likes += 1
                    post.liked = true
                }
                likeCount.textContent = post.likes
                localStorage.setItem("posts", JSON.stringify(posts))
                
                // ارسال event برای به‌روزرسانی صفحه پروجکت
                window.dispatchEvent(new Event("storage"))
            }
        })
    })
}

createpostBtn.addEventListener("click", function() {
    if (currentUsername === "guest") {
        alert("Please login first!")
        return
    }
    overlay.style.display = "block"
    createPostModal.style.display = "flex"
})

overlay.addEventListener("click", function() {
    overlay.style.display = "none"
    createPostModal.style.display = "none"
    namebioModal.style.display = "none"
    titleinput.value = ""
    captioninput.value = ""
    imageinput.value = ""
    nameinput.value = ""
    bioinput.value = ""
})

function createpost(e) {
    const titlevalue = titleinput.value.trim()
    const captionvalue = captioninput.value.trim()
    const imageFile = imageinput.files[0]  
    
    if (currentUsername === "guest") {
        alert("Please login first!")
        return
    }
    
    if (!imageFile) {
        alert("Please select an image!")
        return
    }
    
    const reader = new FileReader()
    
    reader.onload = function(readerevent) {
        const newpost = {
            id: Date.now(),
            username: currentUsername,
            title: titlevalue || "Untitled",
            caption: captionvalue || "",
            img: readerevent.target.result,
            likes: 0,                      
            liked: false
        }
        
        posts.unshift(newpost)  
        localStorage.setItem("posts", JSON.stringify(posts))
        
        // ارسال event برای به‌روزرسانی صفحه پروجکت
        window.dispatchEvent(new Event("storage"))
        
        renderPosts()
        
        overlay.style.display = "none"
        createPostModal.style.display = "none"
        titleinput.value = ""
        captioninput.value = ""
        imageinput.value = ""
        
        alert("Post created successfully!")
    }
    
    reader.readAsDataURL(imageFile) 
}

okayBtn.addEventListener("click", createpost)

// Event listener برای همگام‌سازی بین صفحات
window.addEventListener("storage", function(e) {
    if (e.key === "posts") {
        posts = JSON.parse(e.newValue) || []
        renderPosts()
        console.log("Dashboard: Posts updated from storage event!")
    }
})

// همچنین یک event listener اضافی برای event سفارشی
window.addEventListener("storage", function() {
    const newPosts = JSON.parse(localStorage.getItem("posts")) || []
    if (JSON.stringify(newPosts) !== JSON.stringify(posts)) {
        posts = newPosts
        renderPosts()
        console.log("Dashboard: Posts synced!")
    }
})

renderPosts()

if (userAvatar) {
    profileAvatar.src = userAvatar
}

changeAvatarBtn.addEventListener("click", function() {
    avatarInput.click() 
})

avatarInput.addEventListener("change", function(e) {
    const file = e.target.files[0]
    if (file) {
        const reader = new FileReader()
        reader.onload = function(event) {
            profileAvatar.src = event.target.result
            userAvatar = event.target.result
            localStorage.setItem("dashboardUserAvatar", userAvatar)
        }
        reader.readAsDataURL(file)
    }
})

locationBtn.addEventListener("click", function() {
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone
    
    const timezoneToCountry = {
        "Asia/Tehran": "Iran",
        "Asia/Dubai": "UAE",
        "Asia/Riyadh": "Saudi Arabia",
        "Asia/Baghdad": "Iraq",
        "Asia/Kuwait": "Kuwait",
        "Asia/Doha": "Qatar",
        "Asia/Amman": "Jordan",
        "Asia/Beirut": "Lebanon",
        "Asia/Damascus": "Syria",
        "Asia/Jerusalem": "Israel",
        "Asia/Istanbul": "Turkey",
        "Asia/Baku": "Azerbaijan",
        "Europe/London": "UK",
        "Europe/Paris": "France",
        "Europe/Berlin": "Germany",
        "Europe/Rome": "Italy",
        "Europe/Madrid": "Spain",
        "Europe/Amsterdam": "Netherlands",
        "Europe/Zurich": "Switzerland",
        "Europe/Stockholm": "Sweden",
        "Europe/Oslo": "Norway",
        "Europe/Copenhagen": "Denmark",
        "Europe/Warsaw": "Poland",
        "Europe/Moscow": "Russia",
        "Europe/Athens": "Greece",
        "Europe/Dublin": "Ireland",
        "America/New_York": "USA",
        "America/Los_Angeles": "USA",
        "America/Chicago": "USA",
        "America/Toronto": "Canada",
        "America/Mexico_City": "Mexico",
        "America/Sao_Paulo": "Brazil",
        "America/Buenos_Aires": "Argentina",
        "America/Santiago": "Chile",
        "America/Bogota": "Colombia",
        "Asia/Tokyo": "Japan",
        "Asia/Seoul": "South Korea",
        "Asia/Shanghai": "China",
        "Asia/Singapore": "Singapore",
        "Asia/Kuala_Lumpur": "Malaysia",
        "Asia/Jakarta": "Indonesia",
        "Asia/Bangkok": "Thailand",
        "Asia/Mumbai": "India",
        "Asia/Karachi": "Pakistan",
        "Asia/Dhaka": "Bangladesh",
        "Africa/Cairo": "Egypt",
        "Africa/Casablanca": "Morocco",
        "Africa/Johannesburg": "South Africa",
        "Africa/Lagos": "Nigeria",
        "Australia/Sydney": "Australia",
        "Pacific/Auckland": "New Zealand"
    }
    
    const country = timezoneToCountry[timezone] || "Unknown"
    locationtext.textContent = `📍 ${country}`
    localStorage.setItem("userlocation", country)
    userlocation = country
})

profilename.addEventListener("click", function() {
    overlay.style.display = "block"
    namebioModal.style.display = "block"
    nameinput.value = userName
    bioinput.value = userBio
})

okaymodalbtn.addEventListener("click", function() {
    const namevalue = nameinput.value.trim()
    const biovalue = bioinput.value.trim()
    
    if (namevalue) {
        profilename.textContent = namevalue
        userName = namevalue
        localStorage.setItem("userName", namevalue)
    }
    
    if (biovalue) {
        profilebio.textContent = biovalue
        userBio = biovalue
        localStorage.setItem("userBio", biovalue)
    }
    
    overlay.style.display = "none"
    namebioModal.style.display = "none"
    nameinput.value = ""
    bioinput.value = ""
})