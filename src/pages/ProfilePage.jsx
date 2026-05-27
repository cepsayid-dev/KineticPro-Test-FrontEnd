import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { BlogPostCard } from "../components/BlogPostCard";
import { postService } from "../services/postService";
import "../styles/ProfilePage.css";

export function ProfilePage() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [userPosts, setUserPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchUserPosts = async () => {
            if (!user) {
                return;
            }

            try {
                setLoading(true);
                const posts = await postService.getUserPosts(user.id);
                setUserPosts(posts);
            } catch (err) {
                console.error("Failed to load user posts", err);
                setError("Unable to load your posts at the moment.");
            } finally {
                setLoading(false);
            }
        };

        fetchUserPosts();
    }, [user]);

    const handleEditPost = (postId) => {
        navigate(`/post/${postId}`);
    };

    const handleDeletePost = async (postId) => {
        if (!window.confirm("Delete this post? This cannot be undone.")) {
            return;
        }

        try {
            setLoading(true);
            await postService.deletePost(postId);
            setUserPosts((prev) => prev.filter((post) => post.id !== postId));
        } catch (err) {
            console.error("Failed to delete post", err);
            setError("Unable to delete the post. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="profile-page">
                <div className="loading">Loading your profile...</div>
            </div>
        );
    }

    return (
        <div className="profile-page">
            <div className="profile-container">
                <div className="profile-header">
                    <div className="profile-avatar">
                        {user?.username?.charAt(0).toUpperCase() || "U"}
                    </div>
                    <div className="profile-info">
                        <h1>{user?.username || "User"}</h1>
                        <p className="profile-email">{user?.email || "user@example.com"}</p>
                        <p className="profile-joined">
                            Member since {new Date().toLocaleDateString()}
                        </p>
                    </div>
                    <Link to="/create" className="create-post-btn">
                        + Create New Post
                    </Link>
                </div>

                <div className="profile-stats">
                    <div className="stat">
                        <span className="stat-number">{userPosts.length}</span>
                        <span className="stat-label">Posts Published</span>
                    </div>
                    <div className="stat">
                        <span className="stat-number">0</span>
                        <span className="stat-label">Total Views</span>
                    </div>
                    <div className="stat">
                        <span className="stat-number">0</span>
                        <span className="stat-label">Total Likes</span>
                    </div>
                </div>

                <section className="my-posts">
                    <h2>My Blog Posts</h2>

                    {userPosts.length > 0 ? (
                        <div className="posts-grid">
                            {userPosts.map((post) => (
                                <div key={post.id} className="post-card-wrapper">
                                    <BlogPostCard post={post} />
                                    <div className="post-actions">
                                        <button
                                            className="action-btn edit"
                                            onClick={() => handleEditPost(post.id)}
                                        >
                                            Edit
                                        </button>
                                        <button
                                            className="action-btn delete"
                                            onClick={() => handleDeletePost(post.id)}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="no-posts">
                            <p>You haven't published any posts yet.</p>
                            <Link to="/create" className="create-link">
                                Create your first post
                            </Link>
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
}
