# Image Assets from Pixabay

This directory contains images downloaded from Pixabay for use in the Doctor Website project.

## Images to download:

1. Hero Section:
   - Professional doctor portrait
   - Search: "doctor portrait white coat"
   - Example: https://pixabay.com/photos/doctor-nurse-hospital-medical-3078080/

2. About Section:
   - Doctor headshot
   - Search: "female doctor headshot"
   - Example: https://pixabay.com/photos/doctor-medical-personnel-physician-2556000/

3. Gallery Images:
   - Medical examination room
   - Search: "medical examination room"
   - Example: https://pixabay.com/photos/medical-examination-room-hospital-3079890/
   
   - Modern clinic interior
   - Search: "clinic interior"
   - Example: https://pixabay.com/photos/hospital-corridor-medical-clinic-3079889/
   
   - Diagnostic equipment
   - Search: "medical equipment"
   - Example: https://pixabay.com/photos/medical-equipment-technology-2887560/
   
   - Patient waiting area
   - Search: "hospital waiting room"
   - Example: https://pixabay.com/photos/waiting-room-hospital-chairs-3079891/
   
   - Surgical room
   - Search: "operating room surgery"
   - Example: https://pixabay.com/photos/operation-surgery-medical-2178389/
   
   - Pediatric care
   - Search: "pediatrician child doctor"
   - Example: https://pixabay.com/photos/baby-doctor-girl-healthcare-1860860/

## How to use:

1. Download the images from Pixabay using the links above
2. Save them in this directory with descriptive names:
   - hero-doctor.jpg
   - about-doctor.jpg
   - gallery-examination-room.jpg
   - gallery-clinic-interior.jpg
   - gallery-equipment.jpg
   - gallery-waiting-area.jpg
   - gallery-surgical-room.jpg
   - gallery-pediatric.jpg

3. Update the component files to use these local images instead of the CDN links:

### Hero Component
Replace the CDN link with:
```jsx
<img 
  src="/src/assets/hero-doctor.jpg" 
  alt="Professional Doctor" 
  className="w-full h-96 md:h-[500px] object-cover rounded-xl shadow-xl"
/>
```

### About Component
Replace the CDN link with:
```jsx
<img 
  src="/src/assets/about-doctor.jpg" 
  alt="Dr. Jane Smith" 
  className="w-full h-96 object-cover rounded-xl shadow-lg"
/>
```

### Gallery Component
Update each image src to point to the local assets:
```jsx
const images = [
  { 
    id: 1, 
    src: "/src/assets/gallery-clinic-interior.jpg",
    alt: "Modern clinic interior" 
  },
  { 
    id: 2, 
    src: "/src/assets/gallery-examination-room.jpg",
    alt: "Medical examination room" 
  },
  // ... and so on for each image
];
```

### Testimonials Component
For avatar images, you can download profile pictures from Pixabay:
- Search: "profile picture" or "portrait"
- Example: https://pixabay.com/photos/portrait-profile-face-expression-1390981/

Then update the avatar URLs to point to local assets:
```jsx
avatar: "/src/assets/avatar-sarah.jpg"
```

### Footer Component
For the logo, you can use a medical-related image:
- Search: "medical logo" or "healthcare logo"
- Example: https://pixabay.com/vectors/medical-logo-heart-care-28079/

Then update the logo URL:
```jsx
<img 
  src="/src/assets/logo.jpg" 
  alt="MediCare Logo" 
  className="w-12 h-12 rounded-lg object-cover"
/>
```

## Image Optimization Tips:

1. Resize images to appropriate dimensions before uploading:
   - Hero image: 960x720px
   - Gallery images: 600x400px
   - Avatar images: 100x100px
   - Logo: 50x50px

2. Compress images to reduce file size:
   - Use tools like TinyPNG or Squoosh
   - Aim for file sizes under 200KB when possible

3. Use descriptive filenames and alt text for SEO

4. Consider using WebP format for better compression (if browser support is confirmed)