# FlashGenius - Extensible Flashcard Learning System

## Overview
FlashGenius is a sophisticated web-based flashcard application that supports multiple content sources through a configuration-driven approach. The system automatically converts markdown files into interactive flashcards with scoring, progress tracking, and performance analytics.

## Features
- **Multiple Deck Support**: Load different subject areas from separate markdown files
- **Automatic Markdown Parsing**: Converts structured markdown into flashcards automatically
- **Configuration-Driven**: Easy to add new decks without code changes
- **Performance Analytics**: Track progress by category and subject
- **Theme System**: Light, dark, and Nova modes with animations
- **Responsive Design**: Works on desktop and mobile devices
- **Persistent Storage**: Remembers your progress and preferences

## Adding New Content

### 1. Create a Markdown File
Create a new `.md` file in the project directory with structured content:

```markdown
# Your Subject Title

## Category 1
- **Term 1**: Definition or explanation
- **Term 2**: Another definition
- Facts about the subject that contain "study of", "discovered", or "invented" 

## Category 2
- **Another Term**: Its definition
- **Key Concept**: Detailed explanation

## More Categories...
```

### 2. Update Configuration
Edit `decks-config.json` to include your new deck:

```json
{
  "decks": [
    {
      "id": "your-deck-id",
      "name": "Display Name",
      "description": "Brief description of the content",
      "source": "your-file.md",
      "type": "markdown",
      "categories": [
        "Category 1",
        "Category 2"
      ]
    }
  ]
}
```

### 3. Markdown Parsing Rules
The system automatically creates flashcards from:
- **Bold terms with definitions**: `- **Term**: Definition` becomes "What is term?" → "Definition"
- **Facts with key phrases**: Lines containing "study of", "discovered", or "invented" become questions
- **Categories from headings**: `## Category Name` sets the category for following questions

## Current Decks

### Science & Health Education (`all.md`)
Comprehensive 5th-grade science curriculum covering:
- General science concepts
- Biology and living organisms
- Historical scientific discoveries
- Ecology and environmental science
- Health and disease prevention
- Historical pandemics and public health

### Biology Fundamentals (`biology.md`)
Essential biology concepts including:
- Cell biology and structure
- Plant biology and photosynthesis
- Animal systems and physiology
- Genetics and heredity
- Evolution and adaptation

### Chemistry Basics (`chemistry.md`)
Introduction to chemistry covering:
- Atoms, elements, and the periodic table
- Molecules, compounds, and chemical bonds
- States of matter and phase changes
- Chemical reactions and catalysts
- Important chemical compounds

## Usage

### Deck Selection
1. Use the dropdown in the header to select a deck
2. Click the refresh button to load the selected deck
3. Your selection is automatically saved for next time

### Studying
1. Read each question and think of your answer
2. Click "Reveal Answer" to see the correct response
3. Mark whether you got it correct or incorrect
4. Use the shuffle and reset options to vary your study session

### Performance Tracking
- View your overall score and streak in the header
- Click "Performance Summary" to see detailed analytics by category
- Get personalized study recommendations based on your performance

## File Structure
```
├── index.html              # Main application interface
├── styles.css              # Complete styling system
├── script.js               # Core application logic
├── decks-config.json       # Deck configuration file
├── all.md                  # Original comprehensive science deck
├── biology.md              # Biology-focused content
├── chemistry.md            # Chemistry-focused content
└── README.md              # This documentation
```

## Technical Details

### Configuration System
- `decks-config.json` defines available content sources
- Supports multiple file types (currently markdown)
- Category tracking for performance analytics
- Fallback to hardcoded content if configuration fails

### Markdown Parser
- Extracts structured content from markdown files
- Creates questions automatically from patterns
- Maintains category organization
- Supplements with fallback content if needed

### Data Persistence
- Uses localStorage for user preferences
- Saves deck selection, theme choice, and scoring data
- Maintains best streak records across sessions

## Development

### Adding Features
1. Modify the configuration schema in `decks-config.json`
2. Update the parser logic in `script.js` → `parseMarkdownToFlashcards()`
3. Add new UI elements in `index.html` and style in `styles.css`

### Testing
Run a local HTTP server and navigate to `localhost:8000`:
```bash
python -m http.server 8000
```

### Browser Compatibility
- Modern browsers with ES6+ support
- Uses Fetch API for content loading
- Responsive design with CSS Grid and Flexbox

## Future Extensibility

The system is designed to support:
- Additional file formats (JSON, YAML, etc.)
- Dynamic content loading from APIs
- User-contributed content
- Advanced question types beyond simple Q&A
- Spaced repetition algorithms
- Multi-language support

## License
Educational use and modification encouraged. See individual files for specific licensing terms.