import { useEffect, useRef, useState } from "react";

function ProfilePhotoPicker() {
  const [image, setImage] = useState(null);
  const [showOptions, setShowOptions] = useState(false);

  const cameraRef = useRef(null);
  const galleryRef = useRef(null);

  // Load saved profile picture
  useEffect(() => {
    const savedImage = localStorage.getItem("profilePic");

    if (savedImage) {
      setImage(savedImage);
    }
  }, []);

  // Save selected image
  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      localStorage.setItem("profilePic", reader.result);
      setImage(reader.result);
      setShowOptions(false);
    };

    reader.readAsDataURL(file);
  };

  // Remove profile picture
  const removePhoto = () => {
    localStorage.removeItem("profilePic");
    setImage(null);
    setShowOptions(false);
  };

  // Open camera
  const openCamera = () => {
    cameraRef.current.click();
  };

  // Open gallery
  const openGallery = () => {
    galleryRef.current.click();
  };

  return (
    <div
      style={{
        textAlign: "center",
        position: "relative",
      }}
    >
      {/* Profile Image */}
      <img
        src={
          image ||
          "https://ui-avatars.com/api/?name=User&background=1a73e8&color=fff&size=200"
        }
        alt="Profile"
        className="profile-image"
      />

      {/* Edit Button */}
      <button
        className="camera-edit-btn"
        onClick={() => setShowOptions(true)}
      >
        ✏️ Edit Profile
      </button>

      {/* Bottom Sheet */}
      {showOptions && (
        <div
          className="photo-modal"
          onClick={() => setShowOptions(false)}
        >
          <div
            className="photo-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Change Profile Photo</h3>

            <button onClick={openCamera}>
              📷 Take Photo
            </button>

            <button onClick={openGallery}>
              🖼️ Choose from Gallery
            </button>

            {image && (
              <button
                className="remove-photo-btn"
                onClick={removePhoto}
              >
                🗑 Remove Photo
              </button>
            )}

            <button
              className="cancel-photo-btn"
              onClick={() => setShowOptions(false)}
            >
              ❌ Cancel
            </button>
          </div>
        </div>
      )}

      {/* Camera */}
      <input
        ref={cameraRef}
        type="file"
        accept="image/*"
        capture="environment"
        hidden
        onChange={handleImage}
      />

      {/* Gallery */}
      <input
        ref={galleryRef}
        type="file"
        accept="image/*"
        hidden
        onChange={handleImage}
      />
    </div>
  );
}

export default ProfilePhotoPicker;