# 🎨 Smart Wall Paint Visualizer

A full-stack **MEAN (MongoDB, Express.js, Angular, Node.js)** web application that enables users to upload real room photos, manually select wall areas, preview virtual paint colours with customizable opacity, and save or download their interior designs.

---

## 🚀 Key Features

- **User Authentication:** Secure registration and login with password hashing (`bcrypt`) and JWT authentication.
- **Room Image Upload:** Upload custom room photographs (JPG/PNG) for visualization.
- **Interactive Wall Visualizer:** 
  - Manual polygon/corner selection for accurate wall marking.
  - Real-time paint colour application with custom colour picker and curated palette.
  - Opacity slider for realistic lighting and wall texture blending.
  - Before & After preview and image download option.
- **Cloud Persistence (Saved Designs):** Save painted room designs directly to MongoDB Atlas and view or manage them anytime.
- **Admin Dashboard:** Add, update, or delete paint colours and shade codes in the catalogue.

---

## 🛠️ Tech Stack

- **Frontend:** Angular, TypeScript, HTML5 Canvas, SCSS
- **Backend:** Node.js, Express.js, RESTful APIs
- **Database:** MongoDB Atlas (Mongoose ODM)
- **Authentication:** JSON Web Tokens (JWT) & Bcrypt

---

## ⚙️ Local Setup & Installation

### 1. Clone the Repository
```bash
git clone [https://github.com/patelom22112005/Smart-Wall-Paint-Visualizer.git](https://github.com/patelom22112005/Smart-Wall-Paint-Visualizer.git)
cd Smart-Wall-Paint-Visualizer