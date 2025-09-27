🐧 PenguChirp

PenguChirp is a real-time chat application: PenguClient (frontend) is built with React + Vite, and PenguServer (backend) runs on Node.js + Express with MongoDB and Socket.IO powering the realtime layer. The app provides JWT-based authentication, editable user profiles (image uploads via Cloudinary), one-to-one realtime messaging, online-presence tracking, and seen/unseen message indicators. The frontend uses Context-based state (AuthContext / ChatContext), Axios for API calls, socket.io-client for realtime events, and react-hot-toast for user feedback — the backend exposes REST endpoints and socket events so the system stays modular, easy to extend, and ready for future features like group chat, scaling, or persistent sessions.

🚀 Features
🔐 Authentication (Signup, Login, Logout, Profile Update)
📸 Profile Management (Name, Bio, Profile Picture with Cloudinary)
💬 Real-Time Messaging with Socket.IO
👥 Online Users Tracking
📩 Seen / Unseen Messages Tracking
🎉 Notifications using React Hot Toast

⚙️ Setup Instructions
1️⃣ Clone the repo
git clone <repo-url>

2️⃣ Setup PenguClient (Frontend)
cd PenguClient
npm install
npm run dev

📄 .env in PenguClient
VITE_BACKEND_URL='Yours'

3️⃣ Setup PenguServer (Backend)
cd PenguServer
npm install
npm run server

📄 .env in PenguServer
MONGODB_URI="..."
PORT=5000
JWT_SECRET="..."

CLOUDINARY_CLOUD_NAME="..."
CLOUDINARY_API_KEY="..."
CLOUDINARY_API_SECRET="..."



📦 Dependencies
🔹 PenguClient (Frontend)

To set up the client, make sure you install the required dependencies:

npm install axios react-hot-toast react-router-dom socket.io-client tailwindcss @tailwindcss/vite


For development tools:

npm install -D eslint @eslint/js eslint-plugin-react-hooks eslint-plugin-react-refresh globals @vitejs/plugin-react


🔹 PenguServer (Backend)

For backend setup, install the required dependencies:

npm install express mongoose cors dotenv bcryptjs jsonwebtoken socket.io cloudinary multer


For development tools (nodemon for live reload):

npm install -D nodemon


🙌 Credits

This project is inspired by the GreatStack YouTube channel, which provided the original chat app foundation.
Check out their channel here: https://www.youtube.com/@GreatStackDev