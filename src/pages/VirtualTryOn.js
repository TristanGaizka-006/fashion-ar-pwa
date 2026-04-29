// src/pages/VirtualTryOn.js - FINAL COMPLETE WORKING VERSION
import React, { useRef, useEffect, useState } from 'react';
import * as tf from '@tensorflow/tfjs';
import * as poseDetection from '@tensorflow-models/pose-detection';
import { Link } from 'react-router-dom';
import './VirtualTryOn.css';


function VirtualTryOn() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const previewRef = useRef(null);
  
  const [detector, setDetector] = useState(null);
  const [isModelLoading, setIsModelLoading] = useState(true);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [isTryOnActive, setIsTryOnActive] = useState(false);
  const [selectedGarment, setSelectedGarment] = useState(null);
  const [garmentImage, setGarmentImage] = useState(null);
  const lastPoseRef = useRef(null);

  // Available garments
  const garments = [
    {
      id: 1,
      name: 'White T-Shirt',
      image: '/garments/tshirt-white-overlay.png',
      type: 'shirt'
    },
    {
      id: 2,
      name: 'Blue Denim Jacket',
      image: '/garments/jacket-blue-overlay.png',
      type: 'jacket'
    }
  ];

  // Load pose detection model on mount
  useEffect(() => {
    loadPoseModel();
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      if (previewRef.current) {
        cancelAnimationFrame(previewRef.current);
      }
      stopCamera();
    };
  }, []);

  // Start camera preview when camera becomes active
  useEffect(() => {
    if (isCameraActive && !isTryOnActive) {
      console.log('🎬 Starting camera preview from useEffect');
      drawVideoPreview();
    }
  }, [isCameraActive, isTryOnActive]);

  // Start try-on when isTryOnActive becomes true
  useEffect(() => {
    if (isTryOnActive && detector) {
      console.log('🥽 Starting try-on from useEffect');
      detectPoseAndOverlay();
    }
  }, [isTryOnActive, detector]);

  const loadPoseModel = async () => {
    try {
      console.log('🔄 Initializing TensorFlow...');
      setIsModelLoading(true);

      await tf.ready();
      console.log('✅ TensorFlow ready! Backend:', tf.getBackend());

      console.log('🔄 Loading pose detection model...');
      
      const detector = await poseDetection.createDetector(
        poseDetection.SupportedModels.MoveNet,
        {
          modelType: poseDetection.movenet.modelType.SINGLEPOSE_LIGHTNING
        }
      );

      setDetector(detector);
      setIsModelLoading(false);
      console.log('✅ Pose detection model loaded!');
    } catch (error) {
      console.error('❌ Error loading model:', error);
      setIsModelLoading(false);
      alert('Failed to load AR model: ' + error.message);
    }
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 640 },
          height: { ideal: 480 }
        }
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        
        videoRef.current.onloadedmetadata = () => {
          videoRef.current.play()
            .then(() => {
              console.log('✅ Video playing');
              
              if (canvasRef.current && videoRef.current) {
                canvasRef.current.width = videoRef.current.videoWidth;
                canvasRef.current.height = videoRef.current.videoHeight;
                console.log('Canvas size:', canvasRef.current.width, 'x', canvasRef.current.height);
              }
              
              setIsCameraActive(true);
            })
            .catch(err => {
              console.error('Error playing video:', err);
            });
        };
      }
    } catch (error) {
      console.error('❌ Camera error:', error);
      alert('Camera access denied. Please allow camera permissions.');
    }
  };

  const stopCamera = () => {
    if (previewRef.current) {
      cancelAnimationFrame(previewRef.current);
      previewRef.current = null;
    }
    
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }

    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    
    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    }
    
    setIsCameraActive(false);
    setIsTryOnActive(false);
  };

  const drawVideoPreview = () => {
    if (!videoRef.current || !canvasRef.current || !isCameraActive || isTryOnActive) {
      return;
    }

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    if (video.readyState === video.HAVE_ENOUGH_DATA) {
      try {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      } catch (error) {
        console.error('Draw error:', error);
      }
    }

    previewRef.current = requestAnimationFrame(drawVideoPreview);
  };

  const selectGarment = (garment) => {
    setSelectedGarment(garment);
    console.log('👕 Selected garment:', garment.name);
    
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = garment.image;
    
    img.onload = () => {
      setGarmentImage(img);
      console.log('✅ Garment image loaded from:', garment.image);
      console.log('Image size:', img.width, 'x', img.height);
    };
    
    img.onerror = (error) => {
      console.error('❌ Failed to load garment image from:', garment.image);
      console.log('⚠️ Creating fallback colored garment...');
      
      const canvas = document.createElement('canvas');
      canvas.width = 600;
      canvas.height = 800;
      const ctx = canvas.getContext('2d');
      
      ctx.fillStyle = '#667eea';
      ctx.fillRect(0, 0, 600, 800);
      
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 10;
      ctx.strokeRect(5, 5, 590, 790);
      
      ctx.fillStyle = 'white';
      ctx.font = 'bold 48px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(garment.name, 300, 400);
      
      const fallbackImg = new Image();
      fallbackImg.src = canvas.toDataURL();
      fallbackImg.onload = () => {
        setGarmentImage(fallbackImg);
        console.log('✅ Fallback garment image created');
      };
    };
  };

  const startTryOn = () => {
    if (!detector) {
      alert('Pose detection model not loaded. Please wait...');
      return;
    }
    if (!isCameraActive) {
      alert('Please start camera first!');
      return;
    }
    if (!selectedGarment) {
      alert('Please select a garment first!');
      return;
    }

    console.log('👕 Starting try-on...');
    
    if (previewRef.current) {
      cancelAnimationFrame(previewRef.current);
      previewRef.current = null;
    }

    setIsTryOnActive(true);
  };

  const stopTryOn = () => {
    console.log('⏸️ Stopping try-on');
    setIsTryOnActive(false);
    
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
  };

// Add state to store last detected pose


const detectPoseAndOverlay = async () => {
  if (!isTryOnActive || !detector || !videoRef.current || !canvasRef.current) {
    return;
  }

  const video = videoRef.current;
  const canvas = canvasRef.current;
  const ctx = canvas.getContext('2d');

  try {
    // Draw video frame
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Draw garment from LAST pose (using ref - instant access!)
    if (lastPoseRef.current) {  // ✅ CHANGED
      const keypoints = lastPoseRef.current.keypoints;  // ✅ CHANGED
      
      const leftShoulder = keypoints.find(kp => kp.name === 'left_shoulder');
      const rightShoulder = keypoints.find(kp => kp.name === 'right_shoulder');
      const leftHip = keypoints.find(kp => kp.name === 'left_hip');
      const rightHip = keypoints.find(kp => kp.name === 'right_hip');

      if (leftShoulder && rightShoulder && leftHip && rightHip &&
          leftShoulder.score > 0.3 && rightShoulder.score > 0.3) {
        
        overlayGarment(ctx, {
          leftShoulder,
          rightShoulder,
          leftHip,
          rightHip
        });
      } else {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.fillRect(10, 10, 300, 60);
        ctx.fillStyle = '#667eea';
        ctx.font = '16px Arial';
        ctx.fillText('⚠️ Stand straight facing camera', 20, 35);
        ctx.fillText('Make sure shoulders are visible', 20, 55);
      }
    }

    // Detect NEW pose and store directly in ref
    detector.estimatePoses(video).then(poses => {
      if (poses.length > 0) {
        lastPoseRef.current = poses[0];  // ✅ CHANGED - Direct ref update!
      }
    }).catch(err => {
      console.error('Pose detection error:', err);
    });

  } catch (error) {
    console.error('❌ Error:', error);
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  }

  animationRef.current = requestAnimationFrame(detectPoseAndOverlay);
};

const overlayGarment = (ctx, bodyPoints) => {
  if (!garmentImage) {
    console.log('❌ No garment image!');
    return;
  }

  const { leftShoulder, rightShoulder, leftHip, rightHip } = bodyPoints;
  const canvas = canvasRef.current;

  // Calculate dimensions
  const shoulderWidth = Math.abs(rightShoulder.x - leftShoulder.x);
  const shoulderCenterX = (leftShoulder.x + rightShoulder.x) / 2;
  const shoulderCenterY = (leftShoulder.y + rightShoulder.y) / 2;
  
  const hipCenterY = (leftHip.y + rightHip.y) / 2;
  const torsoHeight = Math.abs(hipCenterY - shoulderCenterY);

  // Calculate garment size
  let garmentWidth = shoulderWidth * 1.5;
  let garmentHeight = torsoHeight * 1.6;
  
  // ✅ FIX: Ensure minimum size
  garmentWidth = Math.max(garmentWidth, 100);
  garmentHeight = Math.max(garmentHeight, 150);
  
  // Calculate position
  let offsetX = shoulderCenterX - (garmentWidth / 2);
  let offsetY = shoulderCenterY - (garmentHeight * 0.15);

  // Type-specific adjustments
  if (selectedGarment.type === 'jacket') {
    garmentWidth *= 1.2;
    garmentHeight *= 1.1;
    offsetX = shoulderCenterX - (garmentWidth / 2);
  }

  // ✅ CRITICAL FIX: Clamp to canvas bounds
  offsetX = Math.max(0, Math.min(offsetX, canvas.width - garmentWidth));
  offsetY = Math.max(0, Math.min(offsetY, canvas.height - garmentHeight));
  
  // Ensure dimensions fit in canvas
  garmentWidth = Math.min(garmentWidth, canvas.width - offsetX);
  garmentHeight = Math.min(garmentHeight, canvas.height - offsetY);

  console.log('📐 CLAMPED Garment position:', {
    x: offsetX,
    y: offsetY,
    width: garmentWidth,
    height: garmentHeight,
    canvasW: canvas.width,
    canvasH: canvas.height
  });

  // ✅ VERIFY: Only draw if coordinates are valid
  if (offsetX < 0 || offsetY < 0 || offsetX >= canvas.width || offsetY >= canvas.height) {
    console.error('❌ Invalid coordinates - skipping draw!');
    return;
  }

  // Draw BRIGHT debug rectangle
  ctx.save();
  ctx.strokeStyle = '#00ff00';
  ctx.lineWidth = 4;
  ctx.strokeRect(offsetX, offsetY, garmentWidth, garmentHeight);
  ctx.restore();

  // Draw semi-transparent fill
  ctx.save();
  ctx.fillStyle = 'rgba(255, 0, 255, 0.5)'; // Brighter magenta!
  ctx.fillRect(offsetX, offsetY, garmentWidth, garmentHeight);
  ctx.restore();

  // Draw garment image
  ctx.save();
  ctx.globalAlpha = 0.9;
  
  try {
    ctx.drawImage(
      garmentImage,
      offsetX,
      offsetY,
      garmentWidth,
      garmentHeight
    );
    console.log('✅ Garment drawn successfully at:', offsetX, offsetY);
  } catch (error) {
    console.error('❌ Error drawing garment:', error);
  }
  
  ctx.restore();

  // Draw label
  ctx.save();
  ctx.fillStyle = 'rgba(102, 126, 234, 0.9)';
  ctx.fillRect(offsetX, Math.max(0, offsetY - 35), 180, 30);
  ctx.fillStyle = 'white';
  ctx.font = 'bold 16px Arial';
  ctx.fillText(selectedGarment.name, offsetX + 10, Math.max(18, offsetY - 12));
  ctx.restore();
};

  return (
    <div className="virtual-tryon-page">
      <div className="container">
        <div className="tryon-header">
          <Link to="/" className="back-link">← Back to Home</Link>
          <h1>👕 Virtual Try-On</h1>
          <p>See how clothes look on you using AR technology</p>
        </div>

        <div className="tryon-content">
          <div className="camera-section">
            <div className="camera-container">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                style={{ display: 'none' }}
              />
              <canvas
                ref={canvasRef}
                className="tryon-canvas"
              />
              
              {!isCameraActive && (
                <div className="camera-placeholder">
                  <div className="placeholder-icon">📹</div>
                  <p>Camera not active</p>
                  <p className="placeholder-hint">Click "Start Camera" to begin</p>
                </div>
              )}
            </div>

            <div className="camera-controls">
              {!isCameraActive ? (
                <button 
                  onClick={startCamera}
                  className="btn btn-primary"
                  disabled={isModelLoading}
                >
                  📹 Start Camera
                </button>
              ) : (
                <button 
                  onClick={stopCamera}
                  className="btn btn-secondary"
                >
                  ⏹️ Stop Camera
                </button>
              )}

              {isCameraActive && !isTryOnActive && (
                <button 
                  onClick={startTryOn}
                  className="btn btn-success"
                  disabled={!selectedGarment}
                >
                  👕 Start Try-On
                </button>
              )}

              {isTryOnActive && (
                <button 
                  onClick={stopTryOn}
                  className="btn btn-warning"
                >
                  ⏸️ Stop Try-On
                </button>
              )}
            </div>

            {isModelLoading && (
              <div className="loading-indicator">
                <div className="spinner"></div>
                <p>Loading AR model...</p>
              </div>
            )}
          </div>

          <div className="garment-selection">
            <h3>Select Garment</h3>
            <div className="garment-grid">
              {garments.map(garment => (
                <div
                  key={garment.id}
                  className={`garment-card ${selectedGarment?.id === garment.id ? 'selected' : ''}`}
                  onClick={() => selectGarment(garment)}
                >
                  <div className="garment-image-placeholder">
                    <span className="garment-icon">👕</span>
                  </div>
                  <p className="garment-name">{garment.name}</p>
                  {selectedGarment?.id === garment.id && (
                    <div className="selected-badge">✓</div>
                  )}
                </div>
              ))}
            </div>

            <div className="instructions">
              <h4>📋 Instructions:</h4>
              <ol>
                <li>Select a garment from the list</li>
                <li>Click "Start Camera" and allow camera access</li>
                <li>Stand straight facing the camera</li>
                <li>Click "Start Try-On" to see the garment overlay</li>
                <li>Move around to see different angles!</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VirtualTryOn;