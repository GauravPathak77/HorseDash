"use client";
import { useState } from "react";
import Card from "../components/Card";
import "./style.css";

const horses = [
  {
    name: "Thunder",
    details: {
      icon: "🐎🟢",
      status: "Horse Present",
      hint: "Horse is detected and active in the camera",
      color: "green",
      qa: [
        {
          question: "How is my horse?",
          answer: "Your horse looks healthy and is walking calmly. No sign of illness detected."
        },
        {
          question: "Should I be concerned?",
          answer: "No cause for concern. Everything appears normal."
        }
      ]
    }
  },
  {
    name: "Spirit",
    details: {
      icon: "🐎🚫",
      status: "Horse Missing",
      hint: "Horse is not detected in the current view",
      color: "gray",
      qa: [
        {
          question: "Where is my horse?",
          answer: "No horse is currently detected in the camera view. It may be out of frame or in another area."
        },
        {
          question: "Is everything okay?",
          answer: "The horse is not visible at the moment. If unexpected, please check the stall manually or verify with stable staff."
        }
      ]
    }
  },
  {
    name: "Thunder",
    details: {
      icon: "🐎🟢",
      status: "Lying Down",
      hint: "Horse is lying down and showing inactive behavior",
      color: "green",
      qa: [
        {
          question: "Is my horse okay?",
          answer: "Your horse is lying down and showing behaviors associated with colic. Please call your veterinarian immediately."
        },
        {
          question: "What should I do?",
          answer: "This behavior indicates possible colic. Do not wait. Contact your vet or caretaker now."
        }
      ]
    }
  },
  {
    name: "Spirit",
    details: {
      icon: "🐎⚠️",
      status: "Horse Restless",
      hint: "Showing signs of colic or illness",
      color: "red",
      call_vet: true,
      call_vet_text: "Call Vet",
      call_vet_url: "tel:+1234567890",
      qa: [
        {
          question: "Why is my horse restless?",
          answer: "▲ Your horse is pacing and showing signs of restlessness. This could be environmental or early discomfort — continue to monitor closely."
        }
      ]
    }
  },
];

export default function Home() {
  const [cards, setCards] = useState([]);

  const handleAddCard = async () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "video/mp4";

    input.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const baseName = file.name.split(".")[0];
      const index = parseInt(baseName, 10);

      if (isNaN(index) || index >= horses.length) {
        alert("Not able to add more cards.");
        return;
      }

      const url = URL.createObjectURL(file);
      console.log("Video URL:", url);

      setCards((prev) => [
        ...prev,
        {
          videoUrl: url,
          name: horses[index].name,
          details: horses[index].details,
        },
      ]);
    };

    input.click();
  };

  return (
    <main className="container">
      <h1 className="title">EquiWatch</h1>
      <p className="subtitle">Real-time Horse Monitoring & Behavior Analysis</p>
      <button className="add-btn" onClick={handleAddCard}>
        + Upload Video
      </button>

      <div className="card-row">
        {cards.map((card, i) => (
          <Card
            key={i}
            name={card.name}
            video={card.videoUrl}
            details={card.details}
          />
        ))}
      </div>
    </main>
  );
}
