if (!localStorage.getItem("token")) {
  window.location.replace("login.html");
}

document.addEventListener("DOMContentLoaded", () => {
  const username = localStorage.getItem("username");

  if (username) {
    document.getElementById("profile-name").innerText = username;
    document.getElementById("profile-username").innerText = "@" + username;

    const initials = username.slice(0, 2).toUpperCase();
    document.getElementById("profile-avatar").innerText = initials;
    document.getElementById("nav-avatar").innerText = initials;
  }

  loadPosts();
});

async function createPost() {
  const textarea = document.querySelector(".create-post textarea");
  const content = textarea.value.trim();

  if (content.length < 3) {
    alert("Post too short");
    return;
  }

  const res = await fetch("http://localhost:5000/api/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + localStorage.getItem("token")
    },
    body: JSON.stringify({ content })
  });

  const data = await res.json();

  if (!res.ok) {
    alert(data.error || "Post failed");
    return;
  }

  textarea.value = "";
  loadPosts();
}

async function loadPosts() {
  const res = await fetch("http://localhost:5000/api/posts", {
    headers: {
      "Authorization": "Bearer " + localStorage.getItem("token")

    }
  });

  if (!res.ok) return;

  const posts = await res.json();
  const feed = document.getElementById("posts");
  feed.innerHTML = "";

  document.getElementById("post-count").innerText = posts.length;

  posts.forEach(post => {
    feed.innerHTML += `
      <div class="card post">
        <p class="post-text">${post.content}</p>

        <div class="post-actions">
          <button onclick="likePost('${post._id}')">
            ❤️ ${post.likes.length}
          </button>
          <button onclick="toggleComments('${post._id}')">💬</button>
        </div>

        <div class="comments-section" id="comments-box-${post._id}" style="display:none">
          <div id="comments-${post._id}"></div>

          <div class="add-comment">
            <input id="comment-${post._id}" placeholder="Write a comment..." />
            <button onclick="addComment('${post._id}')">Post</button>
          </div>
        </div>
      </div>
    `;
  });
}

function toggleComments(postId) {
  const box = document.getElementById(`comments-box-${postId}`);
  box.style.display = box.style.display === "none" ? "block" : "none";
  loadComments(postId);
}

async function likePost(postId) {
  await fetch(`http://localhost:5000/api/posts/${postId}/like`, {
    method: "PUT",
    headers: {
      "Authorization": localStorage.getItem("token")
    }
  });

  loadPosts();
}

async function addComment(postId) {
  const input = document.getElementById(`comment-${postId}`);
  const text = input.value.trim();
  if (!text) return;

  await fetch(`http://localhost:5000/api/comments/${postId}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": localStorage.getItem("token")
    },
    body: JSON.stringify({ text })
  });

  input.value = "";
  loadComments(postId);
}

async function loadComments(postId) {
  const res = await fetch(`http://localhost:5000/api/comments/${postId}`, {
    headers: {
      "Authorization": localStorage.getItem("token")
    }
  });

  if (!res.ok) return;

  const comments = await res.json();
  const container = document.getElementById(`comments-${postId}`);
  container.innerHTML = "";

  comments.forEach(c => {
    container.innerHTML += `
      <div class="comment">
        <strong>${c.user.username}</strong>
        <span>${c.text}</span>
      </div>
    `;
  });
}

function goToProfile() {
  window.location.href = "profile.html";
}
