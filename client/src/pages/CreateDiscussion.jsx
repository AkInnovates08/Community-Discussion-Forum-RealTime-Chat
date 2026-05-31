import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../services/api";

function CreateDiscussion() {

  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const createDiscussion = async (e) => {
    e.preventDefault();

    try {

      await API.post("/discussions", {
        title,
        description
      });

      alert("Discussion Created Successfully");

      navigate("/dashboard");

    } catch (error) {

      alert("Error Creating Discussion");

    }
  };

  return (
    <>
      <Navbar />

      <div className="create-discussion-page">

        <div className="create-discussion-card">

          <h1>Create New Discussion</h1>

          <p>
            Share ideas, ask questions,
            and start community conversations.
          </p>

          <form onSubmit={createDiscussion}>

            <label>Discussion Title</label>

            <input
              type="text"
              placeholder="Enter discussion title"
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
            />

            <label>Description</label>

            <textarea
              rows="6"
              placeholder="Describe your discussion..."
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
            />

            <button
              type="submit"
              className="primary-btn"
            >
              Create Discussion
            </button>

          </form>

        </div>

      </div>
    </>
  );
}

export default CreateDiscussion;