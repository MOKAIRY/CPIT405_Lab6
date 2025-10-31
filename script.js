let likeCount = 100;
let dislikeCount = 20;
let comments = [];

function setCookie(name, value, days = 7) {
  const d = new Date();
  d.setTime(d.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = `${name}=${encodeURIComponent(
    value
  )};expires=${d.toUTCString()};path=/`;
}

function getCookie(name) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2)
    return decodeURIComponent(parts.pop().split(";").shift());
}

function deleteCookie(name) {
  document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
}

function updateUI() {
  document.getElementById("likeCount").textContent = likeCount;
  document.getElementById("dislikeCount").textContent = dislikeCount;

  const commentsDiv = document.getElementById("comments");
  commentsDiv.innerHTML = "";
  comments.forEach((c) => {
    const div = document.createElement("div");
    div.classList.add("comment");
    div.textContent = c;
    commentsDiv.appendChild(div);
  });
}

function loadState() {
  likeCount = parseInt(getCookie("likeCount")) || likeCount;
  dislikeCount = parseInt(getCookie("dislikeCount")) || dislikeCount;
  const storedComments = getCookie("comments");
  if (storedComments) comments = JSON.parse(storedComments);
  updateUI();
}

document.getElementById("likeBtn").addEventListener("click", () => {
  if (!getCookie("voted")) {
    likeCount++;
    setCookie("likeCount", likeCount);
    setCookie("voted", "like");
    updateUI();
  } else {
    alert("You already voted!");
  }
});

document.getElementById("dislikeBtn").addEventListener("click", () => {
  if (!getCookie("voted")) {
    dislikeCount++;
    setCookie("dislikeCount", dislikeCount);
    setCookie("voted", "dislike");
    updateUI();
  } else {
    alert("You already voted!");
  }
});

document.getElementById("submitComment").addEventListener("click", () => {
  const comment = document.getElementById("commentInput").value.trim();
  if (comment) {
    if (!getCookie("commented")) {
      comments.push(comment);
      setCookie("comments", JSON.stringify(comments));
      setCookie("commented", "true");
      document.getElementById("commentInput").value = "";
      updateUI();
    } else {
      alert("You already commented!");
    }
  }
});

document.getElementById("clear").addEventListener("click", () => {
  deleteCookie("likeCount");
  deleteCookie("dislikeCount");
  deleteCookie("comments");
  deleteCookie("voted");
  deleteCookie("commented");
  likeCount = 100;
  dislikeCount = 20;
  comments = [];
  updateUI();
});

loadState();
