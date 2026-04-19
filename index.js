const postList = document.getElementById("post-list");

// FUNCTION TO DISPLAY POSTS
function displayPosts(posts) {
    postList.innerHTML = ""; // clear existing content

    posts.forEach(post => {
        const li = document.createElement("li");

        const title = document.createElement("h1");
        title.textContent = post.title;

        const body = document.createElement("p");
        body.textContent = post.body;

        li.appendChild(title);
        li.appendChild(body);

        postList.appendChild(li);
    });
}

// ASYNC FUNCTION TO FETCH POSTS
async function fetchPosts() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        const data = await response.json();

        // OPTIONAL: pick random posts (for "random tab")
        const randomPosts = data.sort(() => 0.5 - Math.random()).slice(0, 10);

        displayPosts(randomPosts);

    } catch (error) {
        console.error("Error:", error);
    }
}

// CALL FUNCTION
fetchPosts();