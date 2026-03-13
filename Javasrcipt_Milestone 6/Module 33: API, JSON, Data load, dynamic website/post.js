const handlePost = () => {
    fetch('https://jsonplaceholder.typicode.com/posts')
        .then(res => res.json())
        .then(data => displayPost(data))
}

const displayPost = posts => {
    const postContainer = document.getElementById('post-container');
    for(const post of posts){
        const postDiv = document.createElement('div');
        postDiv.classList.add('post');
        postDiv.innerHTML = `
            <h3>Title: ${post.title}</h3>
            <p>Post: ${post.body}</p>
        `
        postContainer.appendChild(postDiv);  


    };
}