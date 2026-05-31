import { useState, useEffect } from "react";

import API from "../services/api";

function CommentSection({
  discussionId
}) {

  const [comments,
    setComments] =
    useState([]);

  const [content,
    setContent] =
    useState("");

  useEffect(() => {
    fetchComments();
  }, []);

  const fetchComments =
    async () => {

      try {

        const res =
          await API.get(
            `/comments/${discussionId}`
          );

        setComments(res.data);

      } catch (error) {
        console.log(error);
      }
    };

  const addComment =
    async () => {

      if (!content.trim()) return;

      try {

        await API.post(
          `/comments/${discussionId}`,
          {
            content
          }
        );

        setContent("");

        fetchComments();

      } catch (error) {
        console.log(error);
      }
    };

  return (

    <div className="comments-card">

      <h2>
        Comments
      </h2>

      {
        comments.length === 0 && (

          <div className="empty-comments">
            No Comments Yet
          </div>

        )
      }

      {
        comments.map((comment) => (

          <div
            className="comment-item"
            key={comment._id}
          >

            <div className="comment-user">

              <img
                src={`https://ui-avatars.com/api/?name=${comment.userId?.name}`}
                alt="avatar"
              />

              <div>

                <h4>
                  {comment.userId?.name}
                </h4>

                <p>
                  {comment.content}
                </p>

              </div>

            </div>

          </div>
        ))
      }

      <div className="comment-input-box">

        <textarea
          rows="4"
          placeholder="Write a comment..."
          value={content}
          onChange={(e) =>
            setContent(
              e.target.value
            )
          }
        />

        <button
          className="primary-btn"
          onClick={addComment}
        >
          Post Comment
        </button>

      </div>

    </div>
  );
}

export default CommentSection;