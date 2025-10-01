import React, { useContext, useEffect, useState } from 'react';
import { ChatContext } from '../../context/ChatContext';
import { AuthContext } from '../../context/AuthContext';
import assets from '../assets/assets';

const RightSidebar = () => {
  const { selectedUser, messages } = useContext(ChatContext);
  const { logout, onlineUsers } = useContext(AuthContext);
  const [messageImages, setMessageImages] = useState([]);

  useEffect(() => {
    if (messages) {
      const images = messages
        .filter(msg => msg.image)
        .map(msg => msg.image);
      setMessageImages(images);
    }
  }, [messages]);

  // ✅ CRITICAL FIX: Only render if a user is selected
  if (!selectedUser) {
    return (
      <div className='flex flex-col items-center justify-center gap-2 text-gray-500 bg-white/10 max-md:hidden'>
        <img src={assets.logo_icon} className='max-w-16' alt="logo" />
        <p>Select a user to view their profile.</p>
      </div>
    );
  }

  return (
    <div className={`bg-[#8185B2]/10 h-full p-5 rounded-l-xl text-white overflow-y-scroll max-sm:hidden`}>
      <div className="flex flex-col items-center gap-2">
        <img src={selectedUser.profilePic || assets.avatar_icon} alt="user profile" className="w-20 h-20 rounded-full" />
        <p className="flex items-center gap-2 text-lg">
          {selectedUser.fullName}
          {onlineUsers.includes(selectedUser._id) && <span className="w-2 h-2 rounded-full bg-green-500"></span>}
        </p>
        <p className="text-sm text-center text-gray-400">{selectedUser.bio}</p>
      </div>

      <hr className="my-5 border-t border-gray-600" />

      <div className="flex flex-col gap-3">
        <p className="text-lg font-medium">Media</p>
        <div className="grid grid-cols-2 gap-3">
          {messageImages.map((image, index) => (
            <img
              key={index}
              src={image}
              alt="shared media"
              className="w-full h-auto rounded-md cursor-pointer"
              onClick={() => window.open(image, '_blank')}
            />
          ))}
        </div>
      </div>

      <button onClick={logout} className="mt-8 w-full py-2 bg-red-500 rounded-full text-white font-medium">
        Logout
      </button>
    </div>
  );
};

export default RightSidebar;