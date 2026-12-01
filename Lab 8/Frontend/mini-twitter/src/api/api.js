const MOCK_SERVER_URL = "http://localhost:3320";

// 1. Fetch all posts from `${MOCK_SERVER_URL}/posts`.
// 2. Handle non-ok responses (e.g., if (!response.ok) throw new Error(...)).
// 3. Parse and return the JSON data.
// 4. Wrap in a try...catch block to handle errors.
export const getAllPosts = async () => {
  try {
    const response = await fetch(`${MOCK_SERVER_URL}/posts`);
    if(!response.ok)
      throw new Error(`Failed to get all posts: ${response.status} ${response.statusText}`);
    return await response.json();
  }
  catch(ex) {
    console.error(ex);
    return [];
  }
};

// 1. Fetch a single post from `${MOCK_SERVER_URL}/posts/${postId}`.
// 2. Fetch comments for that post from `${MOCK_SERVER_URL}/posts/${postId}/comments`.
// 3. Handle errors for *both* fetches.
// 4. Return an object containing both: { post: postData, comments: commentsData }
export const getPostDetails = async (postId) => {
  try {
    const postResponse = await fetch(`${MOCK_SERVER_URL}/posts/${postId}`);
    if(!postResponse.ok)
      throw new Error(`Failed to get Post ${postId}: ${postResponse.status} ${postResponse.statusText}`);

    const commentsResponse = await fetch(`${MOCK_SERVER_URL}/posts/${postId}/comments`);
    if(!commentsResponse.ok)
      throw new Error(`Failed to get Post ${postId}: ${commentsResponse.status} ${commentsResponse.statusText}`);

    const post = await postResponse.json();
    const comments = await commentsResponse.json();
    return {post: post, comments: comments};
  }
  catch(ex) {
    console.error(ex);
    return {post: null, comments: []};
  }
};

// `newPostData` will be an object like { name: '...', content: '...' }
// 1. Send a `POST` request to `${MOCK_SERVER_URL}/posts`.
// 2. The request `method` should be `'POST'`.
// 3. The `headers` should include `'Content-Type': 'application/json'`.
// 4. The `body` should be `JSON.stringify(newPostData)`.
// 5. Handle errors.
export const createNewPost = async (newPostData) => {
  try {
    const response = await fetch(`${MOCK_SERVER_URL}/posts`, {
      method: 'POST',
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newPostData)
    });
    if(!response.ok)
      throw new Error(`Failed to create post: ${response.status} ${response.statusText}`);
    return await response.json();
  }
  catch(ex) {
    console.error(ex);
    throw ex;
  }
};

// `newCommentData` will be an object like { comment: '...' }
// 1. Send a `POST` request to `${MOCK_SERVER_URL}/posts/${postId}/comments`.
// 2. Include the correct `method`, `headers`, and `body` (JSON-stringified).
// 3. Handle errors.
export const createNewComment = async (postId, newCommentData) => {
  try {
    const response = await fetch(`${MOCK_SERVER_URL}/posts/${postId}/comments`, {
      method: 'POST',
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newCommentData)
    })
    if(!response.ok)
      throw new Error(`Failed to create comment: ${response.status} ${response.statusText}`);
    return await response.json();
  }
  catch(ex) {
    console.error(ex);
    throw ex;
  }
};
