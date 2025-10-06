# 💡 FlashGenius - Smart Flashcard Learning

A modern, intelligent flashcard application that adapts to your learning style with hidden answers, multiple educational topics, and enhanced study modes.

## ✨ Features

### 🃏 Flashcard Functionality
- **Hidden Answers**: Questions are shown first, answers are revealed on demand
- **Reveal Mechanism**: Click button or press spacebar to show/hide answers
- **Smooth Animations**: Elegant reveal transitions with visual feedback
- **Mixed Content**: Supports both flashcard-style Q&A and full content slides

### 📖 Content Management
- **Multiple Deck Support**: Biology, Ecology, Disease & Health, Food Chain, Population Pyramid, and Complete Science Review
- **Flexible Data Sources**: Supports both JSON flashcard format and structured markdown content
- **Dynamic Loading**: Seamless switching between different educational topics

### 🎯 Navigation & User Experience
- **Intuitive Navigation**: Forward/backward navigation with keyboard shortcuts
- **Progress Tracking**: Visual progress indicator showing current card position
- **Card Indicators**: Clickable dots for quick navigation to any card
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

### 🎨 Theming & Visual Modes
- **Light/Dark Mode**: Toggle between light and dark themes with persistent preferences
- **Nova Mode**: Special enhanced learning mode with cosmic visual effects and strategic overlays
- **Smooth Animations**: Elegant slide transitions and interactive elements
- **Accessibility**: Keyboard navigation support and reduced motion preferences

### ⌨️ Keyboard Shortcuts
- `←` / `→` : Navigate between flashcards
- `Space` : Reveal/hide answer
- `T` : Toggle light/dark theme
- `N` : Toggle Nova Mode
- `?` : Show/hide keyboard shortcuts help
- `Escape` : Close help overlay

## 🗂️ File Structure

```
flashgenius/
├── index.html          # Main FlashGenius application HTML
├── styles.css          # Comprehensive CSS with flashcard animations
├── script.js           # FlashGenius logic with reveal functionality
├── biology.json        # Biology flashcards data
├── disease_and_health.json  # Disease & health flashcards
├── ecology.json        # Ecology flashcards
├── food_chain.json     # Food chain flashcards
├── population_pyramid.json  # Population pyramid flashcards
├── all.md              # Complete markdown content source
└── README.md           # This documentation
```

## 🚀 Getting Started with FlashGenius

### Option 1: Local File (Limited)
Simply open `index.html` in a modern web browser. Note: This may have CORS restrictions for loading JSON files.

### Option 2: Local Server (Recommended)
```bash
# Navigate to the FlashGenius directory
cd flashgenius

# Start a local HTTP server
python -m http.server 8000

# Open browser and navigate to:
# http://localhost:8000
```

### Option 3: Live Server (VS Code)
If using VS Code with Live Server extension:
1. Right-click on `index.html`
2. Select "Open with Live Server"

## 📊 Data Structure

### JSON Flashcard Format
```json
[
  {
    "front": "Question or term",
    "back": "Answer or definition"
  }
]
```

### Flashcard Object Structure (Internal)
```javascript
{
  id: number,           // Unique flashcard identifier
  title: string,        // Question or front side
  body: string,         // Answer or back side (supports HTML)
  type: string,         // 'flashcard', 'content', 'intro'
  image?: string        // Optional image path
}
```

### Usage Flow
1. **Question Phase**: User sees only the question/front side
2. **Reveal Phase**: User clicks "Reveal Answer" or presses Space
3. **Study Phase**: Answer is shown with smooth animation
4. **Navigation**: User moves to next card (answer auto-hides)

## 🎨 Customization

### Adding New Decks
1. Create a JSON file following the flashcard format
2. Add the deck to the `decks` object in `script.js`:
```javascript
'Your Deck Name': await this.loadJSONDeck('your-file.json')
```

### Modifying Themes
Edit CSS custom properties in `styles.css`:
```css
:root {
  --accent-primary: #your-color;
  --bg-primary: #your-background;
  /* ... other variables */
}
```

### Nova Mode Customization
Modify the `.nova-overlay` styles and animations in `styles.css` to create custom visual effects.

### 🛠️ Technical Details

### Technologies Used
- **HTML5**: Semantic structure with accessibility features
- **CSS3**: Modern styling with custom properties, grid, flexbox, and animations
- **Vanilla JavaScript**: ES6+ with async/await, classes, and modules
- **Web APIs**: LocalStorage for preferences, Fetch API for data loading

### Browser Compatibility
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

### Performance Features
- **Lazy Loading**: Cards are generated only when deck is selected
- **Efficient DOM Manipulation**: Minimal reflows and repaints
- **CSS Animations**: Hardware-accelerated animations using transform and opacity
- **Debounced Events**: Optimized event handling for smooth interactions

## 🎓 Educational Content in FlashGenius

FlashGenius includes comprehensive 5th-grade science content covering:

- **Biology**: Living organisms, cells, and life processes
- **Chemistry**: Atoms, molecules, and basic chemical concepts
- **Physics**: Motion, forces, energy, and physical properties
- **Earth Science**: Weather, geology, and Earth processes
- **Ecology**: Ecosystems, food chains, and environmental interactions
- **Health Science**: Disease prevention, bacteria, viruses, and historical pandemics

## 🔧 Advanced Features

### Nova Mode
Nova Mode provides an enhanced learning experience with:
- Cosmic particle effects and constellation patterns
- Modified color schemes for better focus
- Strategic visual overlays to aid memory retention
- Symbolically themed UI elements

### Responsive Design
The application adapts to different screen sizes:
- **Desktop**: Full-featured layout with side-by-side elements
- **Tablet**: Optimized spacing and touch-friendly controls
- **Mobile**: Stacked layout with larger touch targets

### Accessibility
- Semantic HTML structure for screen readers
- Keyboard navigation support
- High contrast color schemes
- Reduced motion support for users with vestibular disorders
- Focus indicators for interactive elements

## 📱 Mobile Optimization

- Touch-friendly navigation controls
- Responsive typography scaling
- Optimized spacing for thumb navigation
- Fast tap response without 300ms delay
- Landscape and portrait orientation support

## 🔒 Privacy & Data

- No external data collection
- All preferences stored locally using localStorage
- No network requests except for local file loading
- GDPR compliant (no personal data processing)

## 🤝 Contributing to FlashGenius

To contribute to FlashGenius:

1. Fork the repository
2. Create a feature branch
3. Add your improvements
4. Test across different browsers and devices
5. Submit a pull request

### Contribution Ideas
- Additional educational content decks
- New theme options or Nova Mode effects
- Accessibility improvements
- Performance optimizations
- Mobile app version using Cordova/PhoneGap

## 📄 License

FlashGenius is open source and available under the MIT License.

## 🙏 Acknowledgments

- Educational content adapted from 5th-grade science curriculum
- Icons provided by Font Awesome
- Typography using Inter font family
- Inspired by modern flashcard apps and spaced repetition learning

---

**Learn Smarter with FlashGenius! 💡🎓**