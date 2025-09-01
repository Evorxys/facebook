document.addEventListener('DOMContentLoaded', function() {
    const postBtn = document.getElementById('postBtn');
    const postInput = document.getElementById('postInput');
    const feed = document.getElementById('feed');

    function createPost(content) {
        const postDiv = document.createElement('div');
        postDiv.className = 'fb-post';
        postDiv.innerHTML = `
            <div class="fb-content">${content}</div>
            <span class="fb-like">Like (<span class="like-count">0</span>)</span>
        `;
        const likeBtn = postDiv.querySelector('.fb-like');
        const likeCount = postDiv.querySelector('.like-count');
        let liked = false;
        likeBtn.addEventListener('click', function() {
            liked = !liked;
            likeBtn.classList.toggle('liked', liked);
            likeCount.textContent = liked ? '1' : '0';
        });
        feed.prepend(postDiv);
    }

    postBtn.addEventListener('click', function() {
        const content = postInput.value.trim();
        if (content) {
            createPost(content);
            postInput.value = '';
        }
    });

    postInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            postBtn.click();
        }
    });
});