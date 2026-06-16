import React, { useState } from "react";
import "./App.css";

function App() {
  const [data, setData] = useState({
    name: "",
    role: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    portfolio: "",
    experience: "",
    education: "",
    skills: "",
    summary: "",
  });

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const skillList = data.skills
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s);

  return (
    <div className="page">
      <div className="glow glow-left" />
      <div className="glow glow-right" />

      <div className="container">
        <div className="form">
          <p className="eyebrow">Career Profile</p>
          <h2>Build a standout resume snapshot</h2>

          <div className="grid two-col">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              onChange={handleChange}
            />

            <input
              type="text"
              name="role"
              placeholder="Current Role"
              onChange={handleChange}
            />
          </div>

          <div className="grid two-col">
            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={handleChange}
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              onChange={handleChange}
            />
          </div>

          <div className="grid two-col">
            <input
              type="text"
              name="location"
              placeholder="Location"
              onChange={handleChange}
            />

            <input
              type="number"
              name="experience"
              placeholder="Years of Experience"
              min="0"
              onChange={handleChange}
            />
          </div>

          <input
            type="text"
            name="linkedin"
            placeholder="LinkedIn URL"
            onChange={handleChange}
          />

          <input
            type="text"
            name="portfolio"
            placeholder="Portfolio URL"
            onChange={handleChange}
          />

          <input
            type="text"
            name="education"
            placeholder="Highest Education"
            onChange={handleChange}
          />

          <input
            type="text"
            name="skills"
            placeholder="Skills (comma separated)"
            onChange={handleChange}
          />

          <textarea
            name="summary"
            placeholder="Professional Summary"
            onChange={handleChange}
          ></textarea>
        </div>

        <div className="preview">
          <div className="preview-head">
            <p className="preview-label">Live Profile Card</p>
            <h1>{data.name || "Your Name"}</h1>
            <h4>{data.role || "Your Role"}</h4>
          </div>

          <div className="meta-grid">
            <p>{data.email || "email@example.com"}</p>
            <p>{data.phone || "+00 00000 00000"}</p>
            <p>{data.location || "City, Country"}</p>
            <p>
              {data.experience
                ? `${data.experience} years of experience`
                : "0 years of experience"}
            </p>
          </div>

          <div className="links">
            <p>{data.linkedin || "LinkedIn profile"}</p>
            <p>{data.portfolio || "Portfolio website"}</p>
            <p>{data.education || "Education details"}</p>
          </div>

          <h3>Core Skills</h3>
          <div className="skill-wrap">
            {skillList.length > 0 ? (
              skillList.map((skill, i) => <span key={i}>{skill}</span>)
            ) : (
              <span>Add skills to preview tags</span>
            )}
          </div>

          <h3>Summary</h3>
          <p className="summary">
            {data.summary || "Your experience and impact statement will appear here."}
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;