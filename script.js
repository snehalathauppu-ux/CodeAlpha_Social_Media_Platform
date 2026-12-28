
let followers = 120;
let following = false;
let postCount = 0;

function followUser() {
    following = !following;

    followers += following ? 1 : -1;

    document.getElementById("followers").innerText = followers;

    const button = document.querySelector(".profile-card button");
    button.innerText = following ? "Following" : "Follow";
}

function createPost() {
    const postText = document.getElementById("postText");
    const text = postText.value.trim();

    if (text === "") {
        alert("Please write something before posting!");
        return;
    }

    postCount++;

    const post = document.createElement("div");
    post.className = "post";

    const heading = document.createElement("h3");
    heading.innerText = "👩 Snehalatha";

    const content = document.createElement("p");
    content.innerText = text;

    const actions = document.createElement("div");
    actions.className = "post-actions";

    const likeButton = document.createElement("button");
    likeButton.innerText = "❤️ Like (0)";

    let likes = 0;
    let liked = false;

    likeButton.onclick = function () {
        liked = !liked;
        likes += liked ? 1 : -1;
        likeButton.innerText = `❤️ ${liked ? "Liked" : "Like"} (${likes})`;
    };

    const commentInput = document.createElement("input");
    commentInput.placeholder = "Write a comment...";
    commentInput.style.padding = "10px";
    commentInput.style.marginTop = "10px";
    commentInput.style.width = "70%";

    const commentButton = document.createElement("button");
    commentButton.innerText = "Comment";

    const comments = document.createElement("div");
    comments.style.marginTop = "10px";

    commentButton.onclick = function () {
        const commentText = commentInput.value.trim();

        if (commentText === "") {
            alert("Please enter a comment!");
            return;
        }

        const comment = document.createElement("p");
        comment.innerText = "💬 " + commentText;

        comments.appendChild(comment);
        commentInput.value = "";
    };

    actions.appendChild(likeButton);
    actions.appendChild(document.createElement("br"));
    actions.appendChild(commentInput);
    actions.appendChild(commentButton);
    actions.appendChild(comments);

    post.appendChild(heading);
    post.appendChild(content);
    post.appendChild(actions);

    document.getElementById("post-list").prepend(post);

    postText.value = "";
}
