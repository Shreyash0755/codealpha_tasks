if (!localStorage.getItem("token")) {
  window.location.replace("login.html");
}

document.addEventListener("DOMContentLoaded", () => {
  const username = localStorage.getItem("username");

  if (username) {
    const initials = username.slice(0, 2).toUpperCase();
    document.getElementById("profile-name").innerText = username;
    document.getElementById("profile-username").innerText = "@" + username;
    document.getElementById("profile-avatar").innerText = initials;
    document.getElementById("nav-avatar").innerText = initials;
  }

  loadMyPosts();
});

function goHome() {
  window.location.href = "index.html";
}

async function loadMyPosts() {
  const res = await fetch("http://localhost:5000/api/posts", {
    headers: {
      "Authorization": "Bearer " + localStorage.getItem("token")
    }
  });

  if (!res.ok) return;

  const posts = await res.json();
  const container = document.getElementById("profile-posts");
  container.innerHTML = "";

  document.getElementById("profile-post-count").innerText = posts.length;

  posts.forEach(post => {
    container.innerHTML += `
      <div class="card post">
        <p class="post-text">${post.content}</p>
        <div class="post-actions">
          <button>❤️ ${post.likes.length}</button>
          <button>💬</button>
        </div>
      </div>
    `;
  });
}
