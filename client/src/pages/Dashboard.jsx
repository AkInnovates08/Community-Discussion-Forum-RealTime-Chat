import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import API from "../services/api";
import Navbar from "../components/Navbar";

function Dashboard() {

  const [discussions, setDiscussions] =
    useState([]);

  const [search, setSearch] =
    useState("");

  useEffect(() => {
    fetchDiscussions();
  }, []);

  const fetchDiscussions = async () => {

    try {

      const res =
        await API.get(
          "/discussions"
        );

      setDiscussions(
        res.data
      );

    } catch (error) {

      console.log(error);

    }
  };

  const filteredDiscussions =
    discussions.filter((discussion) =>
      discussion.title
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  return (
    <>
      <Navbar />

      <div className="dashboard-container">

        <div className="stats-grid">

          <div className="stat-card">
            <h2>
              {discussions.length}
            </h2>
            <p>
              Total Discussions
            </p>
          </div>

          <div className="stat-card">
            <h2>
              MERN
            </h2>
            <p>
              Community Forum
            </p>
          </div>

          <div className="stat-card">
            <h2>
              Live
            </h2>
            <p>
              Real-Time Chat
            </p>
          </div>

        </div>

        <div className="search-container">
          <input
            className="search-input"
            placeholder="Search Discussions..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
          />
        </div>

        <div className="dashboard-grid">

          <div className="sidebar">

            <h3>
              Trending Topics
            </h3>

            <div className="sidebar-item">
              React Development
            </div>

            <div className="sidebar-item">
              MERN Stack
            </div>

            <div className="sidebar-item">
              Artificial Intelligence
            </div>

            <div className="sidebar-item">
              Machine Learning
            </div>

            <div className="sidebar-item">
              Data Structures
            </div>

            <div className="sidebar-item">
              Career Guidance
            </div>

          </div>

          <div>

            <h2
              style={{
                marginBottom:
                  "20px"
              }}
            >
              Latest Discussions
            </h2>

            {filteredDiscussions.length ===
            0 ? (
              <div className="discussion-card">

                <h3>
                  No Discussions Found
                </h3>

              </div>
            ) : (
              filteredDiscussions.map(
                (discussion) => (

                  <div
                    className="discussion-card"
                    key={
                      discussion._id
                    }
                  >

                    <h2 className="discussion-title">
                      {
                        discussion.title
                      }
                    </h2>

                    <p className="discussion-author">
                      Posted By :
                      {
                        discussion
                          .createdBy
                          ?.name
                      }
                    </p>

                    <p className="discussion-description">
                      {
                        discussion.description
                      }
                    </p>

                    <Link
                      className="open-btn"
                      to={`/discussion/${discussion._id}`}
                    >
                      Open Discussion
                    </Link>

                  </div>
                )
              )
            )}

          </div>

          <div>

            <div className="notifications">

              <h3>
                Community Info
              </h3>

              <div className="notification-item">
                Build discussions
              </div>

              <div className="notification-item">
                Join conversations
              </div>

              <div className="notification-item">
                Real-time messaging
              </div>

              <div className="notification-item">
                JWT Authentication
              </div>

              <div className="notification-item">
                MERN Stack Project
              </div>

            </div>

          </div>

        </div>

      </div>
    </>
  );
}

export default Dashboard;