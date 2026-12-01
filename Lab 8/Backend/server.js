const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

let nextPostId = 0;
let nextCommentId = 0;
const posts = [];
const commentsByPost = {};

// GET /posts
app.get("/posts", (req, res) => {
  res.json(posts);
});

// GET /posts/:id
app.get("/posts/:id", (req, res) => {
  const id = req.params.id;
  if (id === -1) {
    return res.status(404).json({ error: "Post not found" });
  }
  res.json(posts[id]);
});

// POST /posts
app.post("/posts", (req, res) => {
  const { name, content } = req.body;
  if (!name || !content) {
    return res.status(400).json({ error: "title and content is required" });
  }

  const post = {
    id: nextPostId++,
    name: name,
    content,
  };

  posts.push(post);
  commentsByPost[post.id] = [];
  res.status(201).json(post);
});

// GET /posts/:id/comments
app.get("/posts/:id/comments", (req, res) => {
  const id = req.params.id;
  if (id === -1) {
    return res.status(404).json({ error: "Post not found" });
  }

  const postId = posts[id].id;
  res.json(commentsByPost[postId] || []);
});

// POST /posts/:id/comments
app.post("/posts/:id/comments", (req, res) => {
  const id = req.params.id;
  if (id === -1) {
    return res.status(404).json({ error: "Post not found" });
  }

  const { comment } = req.body;
  if (!comment || !String(comment).trim()) {
    return res.status(400).json({ error: "comment is required" });
  }

  const postId = posts[id].id;
  if (!commentsByPost[postId]) {
    commentsByPost[postId] = [];
  }

  const newComment = {
    id: nextCommentId++,
    postId,
    comment: String(comment).trim(),
  };

  commentsByPost[postId].push(newComment);
  res.status(201).json(newComment);
});

const PORT = 3320;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});