// function getPostsFromAPI() {
//   // Replace this with the URL of the JSON API that returns an array of image URLs
//   const url = 'https://cautious-chainsaw-pj4vp7pgrp672645v-3000.app.github.dev/posts.json';
//   if (url == 'YOUR_URL_GOES_HERE') {
//     alert('Error: Replace url value in tacostagram.js')
//   }

//   // Make a GET request to the API
//   fetch(url)
//     .then(response => response.json()) // Parse the response as JSON
//     .then(posts => {
//       // Loop through the array of posts and build html for each
//       for (let post of posts) {
//         // Log post data to browser console
//         console.log(post);

//         // html for each post goes here
//         let html = ``;

//         const postsDiv = document.querySelector('#posts');
//         postsDiv.innerHTML += html
//       };
//     })
//     .catch(error => {
//       console.error('Error fetching posts:', error);
//     });
// }

// const getPostsButton = document.querySelector('#get-posts-button');
// getPostsButton.addEventListener('click', getPostsFromAPI);

function getPostsFromAPI() {
  const url = 'https://cautious-chainsaw-pj4vp7pgrp672645v-3000.app.github.dev/posts.json';
  if (url == 'YOUR_URL_GOES_HERE') {
    alert('Error: Replace url value in tacostagram.js')
  }

  fetch(url)
    .then(response => response.json())
    .then(posts => {
      for (let post of posts) {
        console.log(post);

        const date = new Date(post.created_at).toLocaleDateString('en-US', {
          year: 'numeric', month: 'long', day: 'numeric'
        });

        let html = `
          <div class="post" id="post-${post.id}">
            <img src="${post.image}" alt="Taco post image" />
            <p class="body">${post.body}</p>
            <p class="date">${date}</p>
          </div>
        `;

        const postsDiv = document.querySelector('#posts');
        postsDiv.innerHTML += html;
      };
    })
    .catch(error => {
      console.error('Error fetching posts:', error);
    });
}

const getPostsButton = document.querySelector('#get-posts-button');
getPostsButton.addEventListener('click', getPostsFromAPI);