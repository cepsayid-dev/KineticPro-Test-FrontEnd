import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { postService } from "../services/postService";
import "../styles/PostPage.css";

export function PostPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    content: "",
  });
  const [commentText, setCommentText] = useState("");
  const [commentError, setCommentError] = useState("");
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [editingCommentText, setEditingCommentText] = useState("");

  useEffect(() => {
    const loadPost = async () => {
      try {
        setLoading(true);
        const fetchedPost = await postService.getPost(id);
        setPost(fetchedPost);
        setFormData({
          title: fetchedPost.title,
          description: fetchedPost.description,
          category: fetchedPost.category,
          content: fetchedPost.content,
        });
        const fetchedComments = await postService.getPostComments(id);
        setComments(fetchedComments);
      } catch (err) {
        console.error("Failed to load post", err);
        setError(
          typeof err === "string"
            ? err
            : "Unable to load the post. Please refresh the page."
        );
      } finally {
        setLoading(false);
      }
    };

    loadPost();
  }, [id]);

  const isAuthor = post?.userId === user?.id;

  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const handleToggleEdit = () => {
    setEditMode((prev) => !prev);
    setCommentError("");
    if (!editMode && post) {
      setFormData({
        title: post.title,
        description: post.description,
        category: post.category,
        content: post.content,
      });
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSavePost = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await postService.updatePost(id, formData);
      setPost(response.post);
      setEditMode(false);
    } catch (err) {
      console.error("Failed to update post", err);
      setError(
        typeof err === "string"
          ? err
          : err.message || "Unable to update post."
      );
    }
  };

  const handleDeletePost = async () => {
    if (!window.confirm("Delete this post? This cannot be undone.")) {
      return;
    }

    try {
      await postService.deletePost(id);
      navigate("/");
    } catch (err) {
      console.error("Failed to delete post", err);
      setError(
        typeof err === "string"
          ? err
          : err.message || "Unable to delete post."
      );
    }
  };

  const handleSubmitComment = async (e) => {
    e.preventDefault();
    setCommentError("");

    if (!commentText.trim()) {
      setCommentError("Please enter a comment before submitting.");
      return;
    }

    try {
      await postService.addComment(id, commentText.trim());
      setCommentText("");
      const refreshedComments = await postService.getPostComments(id);
      setComments(refreshedComments);
    } catch (err) {
      console.error("Failed to save comment", err);
      setCommentError(
        typeof err === "string"
          ? err
          : err.message || "Unable to save comment."
      );
    }
  };

  const startEditingComment = (comment) => {
    setEditingCommentId(comment.id);
    setEditingCommentText(comment.content);
    setCommentError("");
  };

  const cancelEditingComment = () => {
    setEditingCommentId(null);
    setEditingCommentText("");
  };

  const handleUpdateComment = async (commentId) => {
    if (!editingCommentText.trim()) {
      setCommentError("Comment cannot be empty.");
      return;
    }

    try {
      await postService.updateComment(commentId, editingCommentText.trim());
      const refreshedComments = await postService.getPostComments(id);
      setComments(refreshedComments);
      cancelEditingComment();
    } catch (err) {
      console.error("Failed to update comment", err);
      setCommentError(
        typeof err === "string"
          ? err
          : err.message || "Unable to update comment."
      );
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm("Delete this comment?")) {
      return;
    }

    try {
      await postService.deleteComment(commentId);
      setComments((prev) => prev.filter((comment) => comment.id !== commentId));
    } catch (err) {
      console.error("Failed to delete comment", err);
      setCommentError(
        typeof err === "string"
          ? err
          : err.message || "Unable to delete comment."
      );
    }
  };

  if (loading) {
    return (
      <div className="post-page">
        <div className="post-not-found">
          <h1>Loading post...</h1>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="post-page">
        <div className="post-not-found">
          <h1>Post not found</h1>
          <p>The post you're looking for doesn't exist.</p>
          <Link to="/" className="back-link">← Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="post-page">
      <div className="post-container">
        <Link to="/" className="back-link">← Back to Home</Link>

        {error && <div className="error-block">{error}</div>}

        <article className="post-content">
          <header className="post-header">
            {editMode ? (
              <form className="edit-post-form" onSubmit={handleSavePost}>
                <div className="form-group">
                  <label htmlFor="title">Title</label>
                  <input
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="description">Description</label>
                  <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleFormChange}
                    rows="2"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="category">Category</label>
                  <input
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleFormChange}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="content">Content</label>
                  <textarea
                    id="content"
                    name="content"
                    value={formData.content}
                    onChange={handleFormChange}
                    rows="6"
                    required
                  />
                </div>
                <div className="post-actions">
                  <button type="button" className="action-btn cancel" onClick={handleToggleEdit}>
                    Cancel
                  </button>
                  <button type="submit" className="action-btn edit">
                    Save Changes
                  </button>
                </div>
              </form>
            ) : (
              <>
                <h1 className="post-title">{post.title}</h1>
                <div className="post-meta">
                  <span className="post-author">By {post.author}</span>
                  <span className="post-date">{formatDate(post.date)}</span>
                  <span className="post-category">{post.category}</span>
                  <span className="post-comments">{comments.length} comments</span>
                </div>
                {isAuthor && (
                  <div className="post-actions">
                    <button className="action-btn edit" onClick={handleToggleEdit}>
                      Edit Post
                    </button>
                    <button className="action-btn delete" onClick={handleDeletePost}>
                      Delete Post
                    </button>
                  </div>
                )}
              </>
            )}
          </header>

          {!editMode && (
            <div className="post-body">
              <p>{post.description}</p>
              <p>{post.content}</p>
            </div>
          )}
        </article>

        <section className="comment-section">
          <div className="comments-header">
            <h2>Comments</h2>
            <span>{comments.length} discussion{comments.length === 1 ? "" : "s"}</span>
          </div>

          {commentError && <div className="comment-error">{commentError}</div>}

          {isAuthenticated ? (
            <form className="comment-form" onSubmit={handleSubmitComment}>
              <textarea
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Add your comment..."
                rows="4"
              />
              <button type="submit" className="submit-btn">
                Post Comment
              </button>
            </form>
          ) : (
            <div className="comment-help">
              <p>Please log in to leave a comment.</p>
              <Link to="/login" className="auth-link">
                Sign in
              </Link>
            </div>
          )}

          <div className="comment-list">
            {comments.length === 0 ? (
              <div className="no-comments">No comments yet. Be the first to comment.</div>
            ) : (
              comments.map((comment) => {
                const canEditComment = comment.userId === user?.id;
                return (
                  <article key={comment.id} className="comment-card">
                    <div className="comment-header">
                      <div>
                        <span className="comment-author">{comment.username}</span>
                        <span className="comment-date">{formatDate(comment.createdAt)}</span>
                      </div>
                      {canEditComment && (
                        <div className="comment-controls">
                          <button type="button" onClick={() => startEditingComment(comment)} className="comment-control-btn">
                            Edit
                          </button>
                          <button type="button" onClick={() => handleDeleteComment(comment.id)} className="comment-control-btn delete">
                            Delete
                          </button>
                        </div>
                      )}
                    </div>

                    {editingCommentId === comment.id ? (
                      <div className="comment-edit-wrapper">
                        <textarea
                          value={editingCommentText}
                          onChange={(e) => setEditingCommentText(e.target.value)}
                          rows="4"
                        />
                        <div className="comment-edit-actions">
                          <button type="button" className="action-btn cancel" onClick={cancelEditingComment}>
                            Cancel
                          </button>
                          <button type="button" className="action-btn edit" onClick={() => handleUpdateComment(comment.id)}>
                            Save
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p>{comment.content}</p>
                    )}
                  </article>
                );
              })
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
