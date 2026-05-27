import { useState, useEffect } from "react";
import { BlogPostCard } from "../components/BlogPostCard";
import { postService } from "../services/postService";
import "../styles/HomePage.css";

export function HomePage() {
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const data = await postService.getPosts();
        setPosts(data);
        setFilteredPosts(data);
      } catch (err) {
        console.error("Failed to fetch posts", err);
        setError("Unable to load posts at the moment. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  useEffect(() => {
    let filtered = posts;

    // Filter by category
    if (selectedCategory !== "All") {
      filtered = filtered.filter((post) => post.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery.trim() !== "") {
      filtered = filtered.filter(
        (post) =>
          post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          post.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredPosts(filtered);
  }, [selectedCategory, searchQuery, posts]);

  const categories = ["All", ...new Set(posts.map((post) => post.category))];

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to BlogHub</h1>
          <p>Discover amazing stories, tutorials, and insights</p>
        </div>
      </section>

      <section className="content-container">
        <aside className="sidebar">
          <div className="filters">
            <h3>Categories</h3>
            <div className="category-list">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`category-btn ${selectedCategory === category ? "active" : ""
                    }`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </aside>

        <main className="posts-section">
          <div className="search-container">
            <input
              type="text"
              placeholder="Search posts..."
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {loading ? (
            <div className="no-posts">
              <p>Loading posts...</p>
            </div>
          ) : error ? (
            <div className="no-posts">
              <p>{error}</p>
            </div>
          ) : (
            <div className="posts-grid">
              {filteredPosts.length > 0 ? (
                filteredPosts.map((post) => (
                  <BlogPostCard key={post.id} post={post} />
                ))
              ) : (
                <div className="no-posts">
                  <p>No posts found. Try adjusting your filters!</p>
                </div>
              )}
            </div>
          )}
        </main>
      </section>
    </div>
  );
}
