# Romantic Memory Book Website

## Overview
This is a beautifully designed, aesthetic memory book website created as a romantic birthday gift. It features a Pinterest-style pastel scrapbook vibe with smooth animations, decorative elements, and emotional content to celebrate your love story.

## Features
- **9 Pages**: Cover, Our Beginning, Favourite Memories, Travel & Adventures, Little Moments, Photo Gallery, Video Memories, Love Letter, and Final Page
- **Responsive Design**: Works perfectly on both desktop and mobile devices
- **Smooth Transitions**: Page transitions with fade effects
- **Interactive Elements**: Hover animations, clickable photo gallery enlargement
- **Custom Fonts**: Google Fonts for handwritten and elegant typography
- **Pastel Color Scheme**: Soft pinks, lavenders, peaches, and creams
- **Decorative Elements**: Floating hearts, flowers, and stickers

## Project Structure
```
memory-book/
├── index.html          # Cover Page
├── page1.html          # Our Beginning
├── page2.html          # Favourite Memories
├── page3.html          # Travel & Adventures
├── page4.html          # Little Moments
├── page5.html          # Photo Gallery
├── page6.html          # Video Memories
├── page7.html          # Love Letter
├── page8.html          # Final Page
├── css/
│   └── styles.css      # Complete styling with animations
├── js/
│   └── transitions.js  # Smooth page transitions and interactions
├── images/             # Place your photos here
│   ├── collage1.jpg    # Cover collage photos
│   ├── collage2.jpg
│   ├── collage3.jpg
│   ├── heart.png       # Decorative elements
│   ├── flower.png
│   ├── sticker.png
│   ├── beginning1.jpg  # Photos for each page
│   ├── beginning2.jpg
│   ├── memory1.jpg
│   └── ... (add your photos)
├── videos/             # Place your MP4 videos here
│   ├── first_trip.mp4
│   ├── birthday_celebration.mp4
│   └── anniversary_surprise.mp4
└── README.md
```

## How to Use
1. **Open the Website**: Simply open `index.html` in any modern web browser
2. **Navigate**: Use the "Open the Book" button and navigation buttons between pages
3. **Offline Ready**: Works completely offline once loaded

## Customization Guide

### Adding Your Photos
- Place all your photos in the `images/` folder
- Replace placeholder image paths in the HTML files (look for comments like `<!-- Replace with your photos -->`)
- Supported formats: JPG, PNG, GIF
- Recommended sizes:
  - Collage photos: 300x300px
  - Memory photos: 400x300px
  - Polaroid photos: 200x200px

### Adding Videos
- Place MP4 video files in the `videos/` folder
- Update the `<source src="videos/your-video.mp4">` in `page6.html`
- Videos will autoplay muted and have controls

### Personalizing Text
- Edit the HTML files directly to replace placeholder text
- Look for comments indicating where to add your personal content
- Update names, dates, and messages throughout the pages

### Changing Colors/Themes
- Modify the CSS variables in `css/styles.css`
- Current palette: Pastel pinks (#ffb6c1), lavenders (#dda0dd), peaches, creams

## Technical Details
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with gradients, animations, and responsive design
- **JavaScript**: Minimal, focused on smooth transitions
- **Fonts**: Google Fonts (Dancing Script for romantic text, Playfair Display for body)
- **No Frameworks**: Pure vanilla code for maximum compatibility

## Browser Compatibility
Works in all modern browsers:
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Tips for the Perfect Gift
- Add personal photos from your relationship
- Write heartfelt messages in the Love Letter page
- Include videos of special moments
- Print the website or save as PDF for a physical keepsake
- Host it online for easy sharing

## Acknowledgments
Created with love for celebrating beautiful relationships and cherished memories. Make it uniquely yours by adding your personal touches!