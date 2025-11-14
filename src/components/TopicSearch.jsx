import React, { useState } from "react";
import "./TopicSearch.css";

const topicsData = [
  { id: 1, name: "Thermodynamics", category: "Physics" },
  { id: 2, name: "Mitochondria", category: "Biology" },
  { id: 3, name: "Calculus", category: "Mathematics" },
  { id: 4, name: "Organic Chemistry", category: "Chemistry" },
  { id: 5, name: "World War II", category: "History" },
];

const TopicSearch = () => {
  const [search, setSearch] = useState("");

  const filteredTopics = topicsData.filter((topic) =>
    topic.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <div className="container">
      <h2 className="title">Topic Search</h2> 

      <input
        type="text"
        placeholder="Search topics..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search"
      />

      <div className="displayCard">
        {filteredTopics.length > 0 ? (
          filteredTopics.map((topic) => (
            <div key={topic.id} className="topicCard">
              <h3 className="name">{topic.name}</h3>
              <p className="category">{topic.category}</p>
            </div>
          ))
        ) : (
          <p>No topics found</p>
        )}
      </div>
    </div>
  );
};

export default TopicSearch;
