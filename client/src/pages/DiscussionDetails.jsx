import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import API from "../services/api";
import Navbar from "../components/Navbar";
import CommentSection from "../components/CommentSection";
import ChatBox from "../components/ChatBox";

function DiscussionDetails() {

  const { id } = useParams();

  const [discussion, setDiscussion] =
    useState(null);

  const user =
    JSON.parse(
      localStorage.getItem("user")
    );

  useEffect(() => {
    fetchDiscussion();
  }, []);

  const fetchDiscussion = async () => {

    try {

      const res =
        await API.get(
          `/discussions/${id}`
        );

      setDiscussion(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  if (!discussion) {
    return (
      <>
        <Navbar />
        <div className="loading-container">
          Loading Discussion...
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="discussion-page">

        <div className="discussion-header-card">

          <h1>
            {discussion.title}
          </h1>

          <p className="discussion-meta">
            Posted By :
            {discussion.createdBy?.name}
          </p>

          <p className="discussion-content">
            {discussion.description}
          </p>

        </div>

        <div className="discussion-layout">

          <div>
            <CommentSection
              discussionId={id}
            />
          </div>

          <div>

            <div className="discussion-info-card">

              <h3>
                Discussion Info
              </h3>

              <p>
                Community Discussion
              </p>

              <p>
                Real-Time Chat Enabled
              </p>

              <p>
                Active Status
              </p>

            </div>

            <ChatBox
              discussionId={id}
              user={user}
            />

          </div>

        </div>

      </div>
    </>
  );
}

export default DiscussionDetails;