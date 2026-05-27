import apiClient from "./authService";

const getErrorMessage = (error) => {
    if (error.response?.data) {
        return error.response.data.message || error.response.data || error.message;
    }
    return error.message || "An unknown error occurred";
};

export const postService = {
    getPosts: async () => {
        try {
            const response = await apiClient.get("/posts");
            return response.data;
        } catch (error) {
            throw getErrorMessage(error);
        }
    },

    getPost: async (postId) => {
        try {
            const response = await apiClient.get(`/posts/${postId}`);
            return response.data;
        } catch (error) {
            throw getErrorMessage(error);
        }
    },

    createPost: async (postData) => {
        try {
            const response = await apiClient.post("/posts", postData);
            return response.data;
        } catch (error) {
            throw getErrorMessage(error);
        }
    },

    updatePost: async (postId, postData) => {
        try {
            const response = await apiClient.put(`/posts/${postId}`, postData);
            return response.data;
        } catch (error) {
            throw getErrorMessage(error);
        }
    },

    deletePost: async (postId) => {
        try {
            const response = await apiClient.delete(`/posts/${postId}`);
            return response.data;
        } catch (error) {
            throw getErrorMessage(error);
        }
    },

    getUserPosts: async (userId) => {
        try {
            const response = await apiClient.get(`/posts/user/${userId}`);
            return response.data;
        } catch (error) {
            throw getErrorMessage(error);
        }
    },

    getPostComments: async (postId) => {
        try {
            const response = await apiClient.get(`/posts/${postId}/comments`);
            return response.data;
        } catch (error) {
            throw getErrorMessage(error);
        }
    },

    addComment: async (postId, content) => {
        try {
            const response = await apiClient.post(`/posts/${postId}/comments`, { content });
            return response.data;
        } catch (error) {
            throw getErrorMessage(error);
        }
    },

    updateComment: async (commentId, content) => {
        try {
            const response = await apiClient.put(`/comments/${commentId}`, { content });
            return response.data;
        } catch (error) {
            throw getErrorMessage(error);
        }
    },

    deleteComment: async (commentId) => {
        try {
            const response = await apiClient.delete(`/comments/${commentId}`);
            return response.data;
        } catch (error) {
            throw getErrorMessage(error);
        }
    },
};
