const express = require('express');
const {
  getCommunityPosts,
  createCommunityPost,
  togglePostLike,
  getPostComments,
  createPostComment,
  deletePostComment,
} = require('../controllers/dbController');

const router = express.Router();

// Get all community posts
router.get('/posts', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 50;
    const posts = await getCommunityPosts(limit);
    res.json({ posts });
  } catch (error) {
    console.error('Get posts error:', error);
    res.status(500).json({ error: error.message || 'Failed to get posts' });
  }
});

// Create community post
router.post('/posts', async (req, res) => {
  try {
    const { author_id, content, media_urls } = req.body;
    const post = await createCommunityPost({ author_id, content, media_urls });
    res.status(201).json({ post });
  } catch (error) {
    console.error('Create post error:', error);
    res.status(500).json({ error: error.message || 'Failed to create post' });
  }
});

// Toggle like on post
router.post('/posts/:id/like', async (req, res) => {
  try {
    const { user_id } = req.body;
    const result = await togglePostLike(req.params.id, user_id);
    res.json(result);
  } catch (error) {
    console.error('Toggle like error:', error);
    res.status(500).json({ error: error.message || 'Failed to toggle like' });
  }
});

// Get comments for a post
router.get('/posts/:id/comments', async (req, res) => {
  try {
    const comments = await getPostComments(req.params.id);
    res.json({ comments });
  } catch (error) {
    console.error('Get comments error:', error);
    res.status(500).json({ error: error.message || 'Failed to get comments' });
  }
});

// Create comment on post
router.post('/posts/:id/comments', async (req, res) => {
  try {
    const { author_id, content } = req.body;
    const comment = await createPostComment({
      post_id: req.params.id,
      author_id,
      content,
    });
    res.status(201).json({ comment });
  } catch (error) {
    console.error('Create comment error:', error);
    res.status(500).json({ error: error.message || 'Failed to create comment' });
  }
});

// Delete comment
router.delete('/comments/:id', async (req, res) => {
  try {
    await deletePostComment(req.params.id);
    res.json({ message: 'Comment deleted' });
  } catch (error) {
    console.error('Delete comment error:', error);
    res.status(500).json({ error: error.message || 'Failed to delete comment' });
  }
});

module.exports = router;
