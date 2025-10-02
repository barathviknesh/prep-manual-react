import React from 'react';
import { useParams } from 'react-router-dom';

function ProfilePage() {
  // Extract the userId from the URL using useParams
  const { userId } = useParams();

  // This would typically come from an API based on userId
  const userProfiles = {
    'john': {
      name: 'John Doe',
      role: 'Frontend Developer',
      bio: 'I love building user interfaces with React',
      avatar: 'https://randomuser.me/api/portraits/men/1.jpg'
    },
    'jane': {
      name: 'Jane Smith',
      role: 'UX Designer',
      bio: 'Creating intuitive user experiences is my passion',
      avatar: 'https://randomuser.me/api/portraits/women/2.jpg'
    },
    'alex': {
      name: 'Alex Johnson',
      role: 'Full Stack Developer',
      bio: 'I enjoy working on both frontend and backend technologies',
      avatar: 'https://randomuser.me/api/portraits/men/3.jpg'
    }
  };

  // Get the user's profile data or use a default if not found
  const profile = userProfiles[userId] || {
    name: 'User Not Found',
    role: 'N/A',
    bio: 'The requested user profile does not exist',
    avatar: 'https://randomuser.me/api/portraits/lego/1.jpg'
  };

  return (
    <div style={{
      padding: '20px',
      maxWidth: '600px',
      margin: '0 auto',
      textAlign: 'center'
    }}>
      <h1>User Profile</h1>
      <div style={{
        border: '1px solid #ddd',
        borderRadius: '8px',
        padding: '20px',
        backgroundColor: '#f9f9f9'
      }}>
        <img
          src={profile.avatar}
          alt={profile.name}
          style={{
            width: '150px',
            height: '150px',
            borderRadius: '50%',
            objectFit: 'cover',
            margin: '0 auto 20px'
          }}
        />
        <h2>{profile.name}</h2>
        <p><strong>User ID:</strong> {userId}</p>
        <p><strong>Role:</strong> {profile.role}</p>
        <div style={{ margin: '20px 0' }}>
          <h3>Bio</h3>
          <p>{profile.bio}</p>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
