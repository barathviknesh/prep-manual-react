import React, { useRef, useState } from 'react';

const VideoPlayerExample = () => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  
  const handlePlayPause = () => {
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <section className="example">
      <h2>2. Video Player Controls</h2>
      <div className="example-content">
        <video 
          ref={videoRef} 
          width="300"
          src="https://www.w3schools.com/html/mov_bbb.mp4"
          controls={false}
        />
        <div className="button-group">
          <button onClick={handlePlayPause}>
            {isPlaying ? 'Pause' : 'Play'}
          </button>
          <button onClick={() => videoRef.current.currentTime = 0}>
            Restart
          </button>
        </div>
      </div>
    </section>
  );
};

export default VideoPlayerExample;