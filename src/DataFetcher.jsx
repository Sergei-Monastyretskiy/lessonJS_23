import { useState, useEffect } from 'react';
import './DataFetcher.css';

function DataFetcher() {
    const [users, setUsers] = useState([]);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeTab, setActiveTab] = useState('users');

    // Запит до сервера при завантаженні компонента
    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            setError(null);

            try {
                // Паралельні запити до JSONPlaceholder API
                const [usersResponse, postsResponse] = await Promise.all([
                    fetch('https://jsonplaceholder.typicode.com/users'),
                    fetch('https://jsonplaceholder.typicode.com/posts?_limit=10')
                ]);

                if (!usersResponse.ok || !postsResponse.ok) {
                    throw new Error('Помилка при завантаженні даних');
                }

                const usersData = await usersResponse.json();
                const postsData = await postsResponse.json();

                setUsers(usersData);
                setPosts(postsData);
            } catch (err) {
                setError(err.message);
                console.error('Помилка запиту:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []); // Порожній масив залежностей - виконується один раз

    // Функція для повторного завантаження даних
    const handleRefresh = () => {
        setUsers([]);
        setPosts([]);
        setLoading(true);
        setError(null);

        setTimeout(async () => {
            try {
                const [usersResponse, postsResponse] = await Promise.all([
                    fetch('https://jsonplaceholder.typicode.com/users'),
                    fetch('https://jsonplaceholder.typicode.com/posts?_limit=10')
                ]);

                if (!usersResponse.ok || !postsResponse.ok) {
                    throw new Error('Помилка при завантаженні даних');
                }

                const usersData = await usersResponse.json();
                const postsData = await postsResponse.json();

                setUsers(usersData);
                setPosts(postsData);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }, 500);
    };

    return (
        <div className="data-fetcher-container">
            <div className="header">
                <h2>Завантаження даних з сервера</h2>
                <p className="subtitle">useEffect + API запити</p>
            </div>

            {/* Стан завантаження */}
            {loading && (
                <div className="loading-state">
                    <div className="spinner"></div>
                    <p>Завантаження даних з сервера...</p>
                </div>
            )}

            {/* Стан помилки */}
            {error && !loading && (
                <div className="error-state">
                    <div className="error-icon">⚠️</div>
                    <h3>Помилка завантаження</h3>
                    <p>{error}</p>
                    <button onClick={handleRefresh} className="retry-btn">
                        Спробувати знову
                    </button>
                </div>
            )}

            {/* Успішне завантаження */}
            {!loading && !error && (
                <div className="success-state">
                    <div className="stats">
                        <div className="stat-card">
                            <span className="stat-number">{users.length}</span>
                            <span className="stat-label">Користувачів</span>
                        </div>
                        <div className="stat-card">
                            <span className="stat-number">{posts.length}</span>
                            <span className="stat-label">Постів</span>
                        </div>
                        <button onClick={handleRefresh} className="refresh-btn">
                            🔄 Оновити
                        </button>
                    </div>

                    {/* Вкладки */}
                    <div className="tabs">
                        <button
                            className={`tab ${activeTab === 'users' ? 'active' : ''}`}
                            onClick={() => setActiveTab('users')}
                        >
                            👥 Користувачі
                        </button>
                        <button
                            className={`tab ${activeTab === 'posts' ? 'active' : ''}`}
                            onClick={() => setActiveTab('posts')}
                        >
                            📝 Пости
                        </button>
                    </div>

                    {/* Відображення користувачів */}
                    {activeTab === 'users' && (
                        <div className="data-grid">
                            {users.map((user) => (
                                <div key={user.id} className="user-card">
                                    <div className="user-avatar">
                                        {user.name.charAt(0).toUpperCase()}
                                    </div>
                                    <div className="user-info">
                                        <h3>{user.name}</h3>
                                        <p className="user-username">@{user.username}</p>
                                        <p className="user-email">📧 {user.email}</p>
                                        <p className="user-phone">📱 {user.phone}</p>
                                        <p className="user-website">🌐 {user.website}</p>
                                        <div className="user-company">
                                            <strong>Компанія:</strong> {user.company.name}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Відображення постів */}
                    {activeTab === 'posts' && (
                        <div className="posts-list">
                            {posts.map((post) => (
                                <div key={post.id} className="post-card">
                                    <div className="post-header">
                                        <span className="post-id">#{post.id}</span>
                                        <span className="post-author">User {post.userId}</span>
                                    </div>
                                    <h3 className="post-title">{post.title}</h3>
                                    <p className="post-body">{post.body}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default DataFetcher;
