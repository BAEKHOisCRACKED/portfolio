# Baekho Lunsford - Portfolio Website

A modern, interactive portfolio showcasing game development, video editing, and web design projects. Built with vanilla HTML, CSS, and JavaScript with a dynamic project system powered by JSON.

---

## 🎯 Overview

This portfolio website is a showcase of creative and technical work across multiple disciplines:

- **Game Development**: Unity projects, multiplayer systems, and game ports
- **Video Editing**: Commission work, montages, and shortform content
- **Web Design**: CSS/UI-focused projects and responsive design demos

The site features a sleek, dark-themed interface with smooth animations, dynamic project loading, and an interactive project detail panel system.

---

## 📁 Project Structure

```
portfolio/
├── index.html              # Main landing page
├── hire.html               # Hire/commission contact page
├── projects.json           # Central project database
├── script.js               # Dynamic project loading & interactions
├── style.css               # Complete styling & animations
└── assets/
    ├── videos/
    │   ├── background.mp4            # Hero section background
    │   ├── fps_demo.mp4              # FPS game demo
    │   ├── youtubevideo.mp4          # Video editing sample
    │   ├── OpeningDemo_Website.mp4   # Web design demo
    │   └── BackgroundDemo.mp4        # Background animation demo
    └── screenshots/
        ├── Clothes/                  # Clothing line images
        ├── Graphic Design/           # Design work samples
        ├── retrobowl/                # Retro Bowl screenshots
        ├── UGC/                      # UGC content samples
        └── [game screenshots]        # Various project screenshots
```

---

## 🚀 Features

### Dynamic Project System
- **JSON-based project database** (`projects.json`) containing all project information
- **Automatic rendering** of project cards from structured data
- **Real-time filtering** by project status (live, in progress, archived, deprecated)
- **Easy maintenance** - add or update projects by editing JSON

### Interactive UI Components

**Project Cards**
- Display project title, short description, and status badge
- Show thumbnail images from project media
- Click to open detailed project panel
- Smooth hover and click animations

**Project Detail Panel**
- Full project description and comprehensive details
- Media carousel (images and videos)
- Status indicators with color-coded badges
- Tech stack tags (Unity, C#, Photon, etc.)
- External links (GitHub, live demos, YouTube, etc.)
- Smooth slide-in/slide-out animations

**Navigation & CTAs**
- Fixed "Commission / Hire" button linking to inquiry page
- "View Projects" CTA button for seamless scrolling
- Smooth page transitions with fade animations
- Persistent notifications for user engagement

### Design & Performance
- **Dark theme** with blue accent colors
- **Responsive design** working on desktop and mobile
- **Custom scrollbar** styling matching the theme
- **Smooth animations** using CSS keyframes and transitions
- **Lazy loading** of project content
- **Optimized video playback** with autoplay, mute, and inline attributes

### User Notifications
- Comment notification on page load ("Thanks for visiting!")
- Scroll-triggered notification
- Click-triggered notifications
- Auto-dismissible with manual close button

---

## 📋 Project Data Structure

### projects.json Format

Each project object contains:

```json
{
  "id": "unique-project-id",
  "title": "Project Name",
  "description": "Detailed description of the project...",
  "shortDescription": "Brief one-line description",
  "status": "live|in progress|archived|deprecated",
  "tags": ["Tag1", "Tag2", "Technology"],
  "media": [
    { "type": "image|video", "src": "path/to/media" }
  ],
  "links": [
    { "label": "Link Text", "url": "https://...", "target": "_blank" }
  ],
  "demoPassword": "optional_password" // Only if needed
}
```

**Status Indicators:**
- `live` - Currently active and maintained
- `in progress` - Actively being developed
- `archived` - Completed but not actively maintained
- `deprecated` - Older project kept for historical reference

---

## 🛠️ How to Use

### Viewing the Portfolio

1. **Open locally**: Simply open `index.html` in a browser
2. **Live hosting**: Deploy to GitHub Pages or any static hosting service
3. **No build process required** - vanilla JavaScript, no dependencies

### Customizing Projects

**To add a new project:**

1. Edit `projects.json`
2. Add a new project object to the `projects` array following the structure above
3. Add media files to `assets/videos/` or `assets/screenshots/`
4. Refresh the page - project will appear automatically

**To modify existing projects:**

1. Update the relevant fields in `projects.json`
2. No code changes needed
3. Changes reflect immediately on page refresh

### Customizing Branding

**Change the name and title:**
- Edit the `<title>` tag in `index.html`
- Update the hero section: `<h1 class="hero-title">Your Name</h1>`
- Update subtitle: `<p class="hero-subtitle">Your roles</p>`

**Change colors and styling:**
- All CSS variables and color definitions are in `style.css`
- Search for color values (e.g., `#88e0ff` for cyan) to customize the accent colors
- Modify font sizes, spacing, and animation timings in the same file

**Update contact information:**
- Edit `hire.html` to customize the contact/inquiry page
- Update footer text in `index.html`

---

## 🎨 Design System

### Color Scheme
- **Background**: `#0a0a0a` (near black)
- **Text**: `#e5e5e5` (light gray)
- **Primary Accent**: `#88e0ff` (cyan blue)
- **Secondary Accent**: `#6b8cff` (blue)
- **Status Colors**:
  - Live: Green
  - In Progress: Blue
  - Archived: Gray
  - Deprecated: Red

### Typography
- **Font Family**: Inter (with system font fallbacks)
- **Font Weights**: 300 (light), 400 (regular), 500, 600, 700 (bold)
- **Spacing**: Consistent padding/margin system throughout

### Animations
- **Page transitions**: 0.6s fade-in on load
- **Panel open/close**: 0.4s smooth slide
- **Card hover**: Subtle scale and shadow effects
- **Scroll behavior**: Smooth scrolling enabled globally

---

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints for:
- **Desktop** (1024px+): Full multi-column layout
- **Tablet** (768px-1023px): Adjusted spacing and grid
- **Mobile** (< 768px): Single column with optimized touch targets

Media queries and responsive classes are included in `style.css`.

---

## 🔧 Technical Stack

- **HTML5**: Semantic structure and video embedding
- **CSS3**: 
  - Flexbox & Grid layouts
  - Custom properties (CSS variables)
  - Keyframe animations
  - Media queries for responsiveness
  - Custom scrollbar styling
- **Vanilla JavaScript** (ES6+):
  - Async/await for JSON loading
  - DOM manipulation and event handling
  - Dynamic content rendering
  - Local storage for preferences (extensible)

**No external dependencies** - completely self-contained

---

## 📢 Key Sections

### Hero Section
- Full-width background video
- Overlay gradient for text readability
- Large hero title and subtitle
- CTA button for project navigation
- Animated entrance on page load

### Projects Section
- Responsive grid layout
- Project cards with thumbnail images/videos
- Status badges
- Click-to-expand functionality

### Project Detail Panel
- Slide-in overlay panel
- Full project description
- Media carousel with multiple images/videos
- Tech stack tags with color coding
- External links section
- Smooth animations and close button

### Footer
- Copyright information
- Minimal, clean design

---

## 🚀 Deployment

### GitHub Pages
1. Push to GitHub repository
2. Enable Pages in repository settings
3. Set source to `main` branch (or your default)
4. Live at `https://yourusername.github.io/portfolio`

### Other Hosting
- Upload all files to your hosting provider
- Ensure all file paths are correct (relative paths used throughout)
- Works with any static hosting (Netlify, Vercel, etc.)

### Important Notes
- All paths are relative (no absolute paths)
- Ensure `projects.json` and media files are accessible
- Test thoroughly after deployment

---

## 📝 Maintenance

### Adding Projects
- No code changes needed - only update `projects.json`
- Follow the existing project structure
- Ensure media files exist and paths are correct

### Updating Contact Info
- Edit `hire.html` for commission inquiries
- Update footer in `index.html` if needed
- No changes to main portfolio logic needed

### Performance Optimization
- Videos autoplay with mute and inline playback
- Lazy loading can be added if performance becomes an issue
- CSS is minified for production (optional)

---

## 🐛 Troubleshooting

**Projects not showing?**
- Check console for `projects.json` fetch errors
- Verify media file paths are correct
- Ensure JSON syntax is valid

**Videos not playing?**
- Check video format compatibility (MP4 recommended)
- Ensure videos are in the correct folder
- Verify paths in `projects.json` are accurate

**Styling looks wrong?**
- Clear browser cache (Ctrl+Shift+Delete)
- Verify `style.css` is being loaded
- Check for CSS conflicts if custom styles are added

**Panel not opening?**
- Check browser console for JavaScript errors
- Verify project object has all required fields
- Test with a simple project object first

---

## 📄 License

© 2025 Baekho Lunsford. All rights reserved.

---

## 💬 Contact

- **Portfolio**: This website
- **Hire/Commission**: Use the "Commission / Hire" button
- **GitHub**: Check project links for repositories

---

## Version History

- **v1.0** - Initial portfolio launch
  - Dynamic project system
  - Interactive project panels
  - Responsive design
  - Dark theme with animations
  - All core features implemented

---

## Future Enhancements (Optional)

Consider adding:
- Search and filter functionality
- Sort by tags or status
- Light/dark theme toggle
- More detailed project analytics
- Client testimonials section
- Blog or news section
- Social media integration
- Contact form backend integration

---

**Last Updated**: February 2026

Happy showcasing! 🚀
