"use client";

export default function VideoPlayer({ src }) {
  const handleVideoError = (e) => {
    const video = e.target;
    const error = video.error;

    if (error) {
      console.error("Video error code:", error.code);
      switch (error.code) {
        case error.MEDIA_ERR_ABORTED:
          console.error("Video loading aborted.");
          break;
        case error.MEDIA_ERR_NETWORK:
          console.error("Network error – failed to download video.");
          break;
        case error.MEDIA_ERR_DECODE:
          console.error("Decoding error – corrupt or unsupported codec.");
          break;
        case error.MEDIA_ERR_SRC_NOT_SUPPORTED:
          console.error("Video format not supported.");
          break;
        default:
          console.error("Unknown error.");
          break;
      }
    }
  };

  return (
    <video className="video-player" width="100%" height="300" controls onError={handleVideoError}>
      <source src={src} type="video/mp4" />
      Your browser does not support the video tag.
    </video>
  );
}
