import { Link } from "react-router-dom";
import "../styles/BlogPostCard.css";

export function BlogPostCard({ post }) {
  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <article className="blog-post-card">
      <div className="post-header">
        <h2 className="post-title">{post.title}</h2>
        <span className="post-category">{post.category}</span>
      </div>

      <p className="post-description">{post.description}</p>

      <div className="post-meta">
        <span className="post-author">By {post.author}</span>
        <span className="post-date">{formatDate(post.date)}</span>
        {post.commentCount !== undefined && (
          <span className="post-comments">{post.commentCount} comments</span>
        )}
      </div>

      <Link to={`/post/${post.id}`} className="read-more-btn">
        Read More →
      </Link>
    </article>
  );
}
