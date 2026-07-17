import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useState, useRef } from "react";

import "./Profile.css";

function Profile() {
    const navigate = useNavigate();

    const { user, logout } = useAuth();

    const [profileImage, setProfileImage] =
        useState(null);

    const [showPhotoOptions,
        setShowPhotoOptions] = useState(false);

    const cameraRef = useRef(null);
    const galleryRef = useRef(null);

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    const handleImage = (e) => {
        const file = e.target.files[0];

        if (file) {
            setProfileImage(
                URL.createObjectURL(file)
            );
        }
    };

    return (
        <>
            <Sidebar />

            <div className="profile-content">
             

                <div className="profile-container">
                    <div className="profile-card">

                        <div className="profile-header">

                            <img
                                src={
                                    profileImage ||
                                    "https://i.pravatar.cc/150"
                                }
                                alt="Profile"
                                className="profile-image"
                            />

                            <h2>{user?.name}</h2>

                            <p>{user?.email}</p>

                        </div>

                        <div className="profile-details">

                            <div className="detail-box">
                                <label>Name</label>

                                <span>
                                    {user?.name || "N/A"}
                                </span>
                            </div>

                            <div className="detail-box">
                                <label>Email</label>

                                <span>
                                    {user?.email || "N/A"}
                                </span>
                            </div>

                            <div className="detail-box">
                                <label>Phone</label>

                                <span>
                                    {user?.phone ||
                                        "Not Available"}
                                </span>
                            </div>

                            <div className="detail-box">
                                <label>Account Status</label>

                                <span>Active ✅</span>
                            </div>

                        </div>

                        <div className="profile-stats">

                            <div className="stat-card">
                                <h3>24</h3>
                                <p>Transactions</p>
                            </div>

                            <div className="stat-card">
                                <h3>₹25,000</h3>
                                <p>Wallet Balance</p>
                            </div>

                            <div className="stat-card">
                                <h3>5</h3>
                                <p>Saved Contacts</p>
                            </div>

                        </div>

                        {showPhotoOptions && (
                            <div className="photo-modal">
                                <div className="photo-modal-content">

                                    <h3>
                                        Select Profile Photo
                                    </h3>

                                    <button
                                        className="edit-btn"
                                        onClick={() => cameraRef.current.click()}
                                    >
                                        📷 Camera
                                    </button>

                                    <button
                                        onClick={() => {
                                            galleryRef.current.click();
                                            setShowPhotoOptions(
                                                false
                                            );
                                        }}
                                    >
                                        🖼️ Gallery
                                    </button>

                                    <button
                                        onClick={() =>
                                            setShowPhotoOptions(
                                                false
                                            )
                                        }
                                    >
                                        ❌ Cancel
                                    </button>

                                </div>
                            </div>
                        )}

                        <input
                            ref={cameraRef}
                            type="file"
                            accept="image/*"
                            capture="user"
                            style={{
                                display: "none",
                            }}
                            onChange={handleImage}
                        />

                        <input
                            ref={galleryRef}
                            type="file"
                            accept="image/*"
                            style={{
                                display: "none",
                            }}
                            onChange={handleImage}
                        />

                        <div className="profile-actions">

                            <button
                                className="edit-btn"
                                onClick={() =>
                                    setShowPhotoOptions(
                                        true
                                    )
                                }
                            >
                                Edit Profile
                            </button>

                            <button
                                className="logout-btn"
                                onClick={handleLogout}
                            >
                                Logout
                            </button>

                        </div>

                    </div>
                </div>
            </div>
        </>
    );
}

export default Profile;