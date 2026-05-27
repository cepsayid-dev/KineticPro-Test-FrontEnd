import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { postService } from "../services/postService";
import "../styles/AuthPages.css";

export function CreatePostPage() {
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        category: "",
        content: "",
    });
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");

        if (!formData.title || !formData.description || !formData.content) {
            setError("Please fill in the title, description, and content.");
            return;
        }

        setLoading(true);

        try {
            const response = await postService.createPost(formData);
            setMessage("Post created successfully.");
            navigate(`/post/${response.post.id}`);
        } catch (err) {
            console.error("Create post error:", err);
            setError(
                typeof err === "string"
                    ? err
                    : err.message || "Failed to create post. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h1>Create a New Post</h1>
                <p className="auth-subtitle">Publish a new post and share your ideas with the community.</p>

                {message && <div className="success-message">{message}</div>}
                {error && <div className="error-message">{error}</div>}

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="form-group">
                        <label htmlFor="title">Post Title</label>
                        <input
                            id="title"
                            name="title"
                            type="text"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="Enter your post title"
                            required
                            disabled={loading}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="description">Description</label>
                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Write a short summary for your post"
                            rows="3"
                            required
                            disabled={loading}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="category">Category</label>
                        <input
                            id="category"
                            name="category"
                            type="text"
                            value={formData.category}
                            onChange={handleChange}
                            placeholder="e.g. Technology, Travel"
                            disabled={loading}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="content">Content</label>
                        <textarea
                            id="content"
                            name="content"
                            value={formData.content}
                            onChange={handleChange}
                            placeholder="Write your post content here..."
                            rows="6"
                            required
                            disabled={loading}
                        />
                    </div>

                    <button type="submit" className="submit-btn" disabled={loading}>
                        {loading ? "Publishing..." : "Publish Post"}
                    </button>
                </form>

                <p className="auth-footer">
                    <Link to="/profile" className="auth-link">
                        ← Back to Profile
                    </Link>
                </p>
            </div>
        </div>
    );
}
