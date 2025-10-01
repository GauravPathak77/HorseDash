"use client";
import { useState } from "react";
import VideoPlayer from "./VideoPlayer";

export default function Card({ name, video, details }) {
  const { icon, status, hint, color, qa, call_vet, call_vet_text, call_vet_url } = details;

  const [userInput, setUserInput] = useState("");
  const [response, setResponse] = useState("");

  const handleAsk = () => {
    if (!userInput.trim()) return;

    const match = qa.find((item) =>
      item.question.toLowerCase().includes(userInput.trim().toLowerCase())
    );

    if (match) {
      setResponse(match.answer);
    } else {
      setResponse("Sorry, I don't have an answer for that question.");
    }
  };

  return (
    <div className="card">
      <h2>{name}</h2>
      <div className="video-container">
        <VideoPlayer src={video} />
        <span className="live-badge">LIVE</span>
      </div>

      <div className="status-row">
        <div className={`status ${color}`}>
          <div className="status-icon">{icon}</div>
          <div className="status-label">
            <div className="status-text">{status}</div>
          {call_vet && call_vet_text && call_vet_url && (
            <div className="call-vet">
              <a href={call_vet_url} className="call-vet-btn" target="_blank" rel="noopener noreferrer">
                {call_vet_text}
                </a>
            </div>
          )}
          </div>

          <div className="status-hint">{hint}</div>
        </div>
      </div>

      <div className="response-box">
        <div className="response-input-row">
          <input
            type="text"
            placeholder='Ask a question about your horse...'
            value={userInput}
            onChange={(e) => {
              setUserInput(e.target.value);
              setResponse("");
            }}
          />
          <button onClick={handleAsk}>Ask</button>
        </div>
        {response && <p>{response}</p>}
      </div>
    </div>
  );
}
