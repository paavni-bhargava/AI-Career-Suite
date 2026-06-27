import { useState } from "react";
import "./App.css";
import {
 FaRobot,
 FaBriefcase,
 FaBuilding
} from "react-icons/fa";

function App() {

  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [skills, setSkills] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [emailCount, setEmailCount] = useState(0);
  const [isEditing, setIsEditing] = useState(false);
  const [editedEmail, setEditedEmail] = useState("");
  const [tone, setTone] = useState("Select tone");
  const [name, setName] = useState("");
  const [recruiter, setRecruiter] = useState("");
  const [college, setCollege] = useState("");
  const [experience, setExperience] = useState("");
  const [whyCompany, setWhyCompany] = useState("");

  async function generateEmail() {
  setLoading(true);
  
    if (!name.trim()) {
      alert("Name is required to generate a personalized email.");
      setLoading(false);
      return;
    }

  try {
    const response = await fetch("http://127.0.0.1:8000/generate-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          company,
          role,
          skills,
          tone,
          name,
          recruiter,
          college,
          experience,
          whyCompany
        }),
      }
    );

    const data = await response.json();
    setEmail(data.email);
    setEditedEmail(data.email);
    setEmailCount(prev => prev + 1);
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
}

 return (
  <div className="dashboard">

    <aside className="sidebar">
      <h2>🚀 AI Career Suite</h2>

      <nav>
        <button className="nav-btn active">
          📧 Email Generator
        </button>

        <button className="nav-btn">
          💼 LinkedIn Writer
        </button>

        <button className="nav-btn">
          📄 Cover Letter
        </button>

        <button className="nav-btn">
          🕒 History
        </button>
      </nav>
    </aside>

    <main className="workspace">

      <div className="topbar">

        <div>
          <h2>AI Career Suite</h2>
        </div>

        <div className="user-badge">
          PB
        </div>

      </div>

      <div className="workspace-header">
        <h1>Email Generator</h1>
        <p>
          Generate personalized outreach emails using AI
        </p>
      </div>

      <div className="workspace-grid">

        <div className="form-card">

          <input
            placeholder="👤  Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            placeholder="🏢  Company Name"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />

          <input
            placeholder="💼  Role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          />

          <input
            placeholder="🛠  Skills"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
          />

          <select
            placeholder="💬  Tone"
            value={tone}
            onChange={(e) => setTone(e.target.value)}
          >
            <option>Select tone</option>
            <option>Professional</option>
            <option>Friendly</option>
            <option>Formal</option>
            <option>Confident</option>
            <option>Persuasive</option>
          </select>
          
          <input
            placeholder="👤  Recruiter's Name (Optional)"
            value={recruiter}
            onChange={(e) => setRecruiter(e.target.value)}
          />

          <input
            placeholder="🎓  College (Optional)"
            value={college}
            onChange={(e) => setCollege(e.target.value)}
          />

          <input
            placeholder="💼  Experience (Optional)"
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
          />
          
          <input
            placeholder="🤔  Why this company? (Optional)"
            value={whyCompany}
            onChange={(e) => setWhyCompany(e.target.value)}
          />

          <button
            onClick={generateEmail}
            disabled={loading}
          >
            {loading ? "🤖 Generating..." : "Generate Email"}
          </button>

        </div>

        <div className="output-card">

          <h2>Generated Email</h2>

          {email ? (
            <>
            {isEditing ? (
              <textarea
                className="email-editor"
                value={editedEmail}
                onChange={(e) => setEditedEmail(e.target.value)}
              />
            ) : (
              <pre>{editedEmail}</pre>
            )}
            <div className="action-bar">

              <button
                className="copy-btn"
                onClick={() => navigator.clipboard.writeText(email)}
              >
                📋 Copy
              </button>

              <button
                className="regenerate-btn"
                onClick={generateEmail}
              >
                🔄 Regenerate
              </button>

              <button
                className="edit-btn"
                onClick={() => {
                  if (isEditing) {
                  setEmail(editedEmail);
                }
                setIsEditing(!isEditing);
                }}
              >
                {isEditing ? "💾  Save" : "✏️  Edit"}
              </button>
            </div>            
            </>
          ) : (
            <p className="empty-state">
              ✨ Fill in the details and generate a personalized email.
            </p>
          )}

        </div>
      
      </div>

      <div className="stats-grid">

        <div className="stat-card">
          <span className="stat-title">Emails Generated</span>
          <h3>{emailCount}</h3>
        </div>

        <div className="stat-card">
          <span className="stat-title">AI Provider</span>
          <h3>Groq</h3>
        </div>

        <div className="stat-card">
          <span className="stat-title">Model</span>
          <h3>Llama 3</h3>
        </div>

        <div className="stat-card">
          <span className="stat-title">Status</span>
          <h3>🟢 Online</h3>
        </div>

      </div>

    </main>

  </div>
);
}

export default App;