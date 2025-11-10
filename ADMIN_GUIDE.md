# Admin Dashboard Guide

## 🎨 What's New

### Professional White + Green Color Scheme
- Modern, clean green color palette inspired by environmental and educational websites
- Smooth gradients and professional animations
- Enhanced visual hierarchy with green accents

### Branding Update
- Website name changed from "Sasahal" to **Sabahat** throughout all pages
- Consistent branding across header, footer, articles, and about page

### Admin Credentials
- **Username**: `Sabahat`
- **Password**: `123sabahat`

## 📊 Admin Dashboard Features

### Accessing the Dashboard
1. Navigate to `/admin` or click "Login" in the header
2. Enter credentials:
   - Username: `Sabahat`
   - Password: `123sabahat`
3. You'll be redirected to `/admin/dashboard`

### Dashboard Overview
The dashboard provides:
- **Total Articles Count** - View all published articles
- **Categories Count** - Number of unique categories
- **Quick Statistics** - At-a-glance metrics

### Article Management (CRUD Operations)

#### ✨ Create New Article
1. Click "Create New Article" button
2. Fill in the required fields:
   - **Title** * (required)
   - **Category** * (required) - e.g., Education, Leadership
   - **Read Time** * (required) - e.g., 5 min read
   - **Excerpt** * (required) - Brief summary
   - **Content** * (required) - Full article content (Markdown supported)
3. Optional: Upload an image or import text/PDF files
4. Click "Create Article"

#### ✏️ Edit Existing Article
1. Find the article in the table
2. Click the "Edit" button
3. Update any fields you want to change
4. Click "Update Article"

#### 🗑️ Delete Article
1. Find the article in the table
2. Click the "Delete" button
3. Confirm deletion in the popup

### 📤 File Upload Features

#### Upload Images
- Click the image upload field in the article form
- Select an image file (JPG, PNG, GIF, etc.)
- Image will be converted to base64 and stored
- Preview appears below the upload field

#### Upload PDFs
- Click the file upload field
- Select a PDF file
- You can reference this in your article content

#### Import Text Files
- Upload .txt or .md files
- Content is automatically appended to the article content field
- Great for importing pre-written content

## 🎨 Color Scheme Details

### Primary Green
- **Main Green**: `hsl(142 76% 36%)` - Professional forest green
- **Light Green**: `hsl(142 76% 46%)` - Hover states
- **Dark Green**: `hsl(142 76% 26%)` - Accents

### Secondary Green
- **Teal Accent**: `hsl(158 64% 52%)` - Complementary color for variety

### Backgrounds
- **Clean White**: `hsl(0 0% 100%)` - Main background
- **Light Green Tint**: Subtle green backgrounds for cards and sections

## 🔒 Security Notes

⚠️ **Important**: This is a frontend-only implementation using localStorage. For production:
- Implement proper backend authentication
- Use secure password hashing
- Add JWT tokens for session management
- Store articles in a database
- Add user roles and permissions

## 💾 Data Storage

Articles are stored in browser's localStorage:
- Changes persist across sessions
- Data is stored locally on your computer
- Clearing browser data will reset to default articles
- No backend database required (for now)

## 🚀 Running the Website

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

The website will be available at `http://localhost:5173` (or another port if 5173 is busy).

## 🎯 Features Summary

✅ Professional white + green color scheme  
✅ All "Sasahal" references changed to "Sabahat"  
✅ New admin credentials (Sabahat/123sabahat)  
✅ Full CRUD operations for articles  
✅ Image upload support  
✅ PDF and text file upload  
✅ Real-time article updates  
✅ Category filtering  
✅ Responsive admin dashboard  
✅ Beautiful animations and transitions  
✅ Session-based authentication  

## 📱 Responsive Design

The admin dashboard is fully responsive:
- Mobile-friendly table views
- Touch-optimized buttons
- Adaptive layouts for all screen sizes

## 🎨 UI Enhancements

- Smooth fade-in animations
- Elegant shadows with green tints
- Gradient backgrounds
- Hover effects on interactive elements
- Professional card designs
- Clean typography

Enjoy your new professional green and white article management system! 🌿✨
