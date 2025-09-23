"use client";

import React, { useState } from "react";

export default function Page() {
  const [active, setActive] = useState("home");
  const [posts, setPosts] = useState<{ text: string; category: string }[]>([]);
  const [newPost, setNewPost] = useState("");
  const [category, setCategory] = useState("General");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const categories = ["General", "Tech", "Lifestyle", "Business", "Education"];

  const handleSubmitPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPost.trim()) {
      setPosts([{ text: newPost, category }, ...posts]);
      setNewPost("");
      setCategory("General");
    }
  };

  // Filter & Search
  const filteredPosts = posts.filter(
    (post) =>
      (filter === "All" || post.category === filter) &&
      post.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-600 via-pink-500 to-yellow-400 text-white font-sans">
      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full bg-black/70 shadow-lg z-50 backdrop-blur">
        <nav className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-2xl font-bold">GuestWave</h1>
          <div className="space-x-6">
            <button onClick={() => setActive("home")} className="hover:text-yellow-300">
              Home
            </button>
            <button onClick={() => setActive("about")} className="hover:text-yellow-300">
              About
            </button>
            <button onClick={() => setActive("contact")} className="hover:text-yellow-300">
              Contact
            </button>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="pt-24">
        {/* Home Section */}
        {active === "home" && (
          <section className="px-6 py-20 text-center">
            <h2 className="text-4xl font-extrabold mb-6">Share Your Ideas with GuestWave ✨</h2>
            <p className="max-w-2xl mx-auto text-lg mb-10">
              Post your articles, filter by category, and connect with the community.
            </p>

            {/* Post Submission */}
            <form
              onSubmit={handleSubmitPost}
              className="max-w-xl mx-auto bg-black/40 p-6 rounded-xl shadow-lg"
            >
              <textarea
                placeholder="Write your guest post here..."
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                rows={4}
                className="w-full px-4 py-3 rounded-lg bg-gray-900 text-white outline-none"
              ></textarea>

              {/* Category select */}
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full mt-4 px-4 py-3 rounded-lg bg-gray-900 text-white outline-none"
              >
                {categories.map((c, i) => (
                  <option key={i} value={c}>
                    {c}
                  </option>
                ))}
              </select>

              <button
                type="submit"
                className="mt-4 w-full bg-yellow-400 text-black font-semibold py-3 rounded-lg hover:bg-yellow-500"
              >
                Publish Post
              </button>
            </form>

            {/* Search & Filter */}
            <div className="max-w-3xl mx-auto mt-12 flex flex-col md:flex-row items-center gap-4">
              <input
                type="text"
                placeholder="Search posts..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 px-4 py-3 rounded-lg bg-gray-900 text-white outline-none"
              />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="px-4 py-3 rounded-lg bg-gray-900 text-white outline-none"
              >
                <option value="All">All Categories</option>
                {categories.map((c, i) => (
                  <option key={i} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Recent Posts */}
            <div className="mt-12 max-w-3xl mx-auto text-left">
              <h3 className="text-2xl font-bold mb-4">Recent Guest Posts</h3>
              {filteredPosts.length === 0 ? (
                <p className="text-gray-200">No matching posts found.</p>
              ) : (
                <ul className="space-y-4">
                  {filteredPosts.map((post, idx) => (
                    <li
                      key={idx}
                      className="bg-black/40 p-4 rounded-lg shadow hover:scale-105 transform transition"
                    >
                      <span className="text-yellow-300 font-semibold">{post.category}:</span>{" "}
                      {post.text}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        )}

        {/* About Section */}
        {active === "about" && (
          <section className="px-6 py-20 text-center">
            <h2 className="text-3xl font-bold mb-6">About GuestWave</h2>
            <p className="max-w-3xl mx-auto text-lg leading-relaxed">
              GuestWave is your one-stop guest posting hub. Share articles in categories like
              technology, lifestyle, business, and more.  
              Discover great content, build your audience, and grow with the community.
            </p>
          </section>
        )}

        {/* Contact Section */}
        {active === "contact" && (
          <section className="px-6 py-20 text-center">
            <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
            <form className="max-w-xl mx-auto space-y-6 bg-black/40 p-6 rounded-xl shadow-lg">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-3 rounded-lg bg-gray-900 text-white outline-none"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-4 py-3 rounded-lg bg-gray-900 text-white outline-none"
              />
              <textarea
                placeholder="Your Message"
                rows={5}
                className="w-full px-4 py-3 rounded-lg bg-gray-900 text-white outline-none"
              ></textarea>
              <button className="w-full bg-yellow-400 text-black py-3 rounded-lg font-semibold hover:bg-yellow-500">
                Send Message
              </button>
            </form>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-black/70 text-center py-6 mt-12">
        <p className="text-gray-300">
          © {new Date().getFullYear()} GuestWave – All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}
