# 🔮 Cyber Witch Password Generator

A mystical browser extension that conjures secure passwords with a captivating cyber witch theme! Generate strong passwords with customizable complexity while enjoying magical visual effects and witchy aesthetics.

![Cyber Witch Password Generator](https://img.shields.io/badge/Version-1.0-9d4edd?style=for-the-badge)
![Browser Support](https://img.shields.io/badge/Browser-Chrome%20%7C%20Firefox%20%7C%20Edge-purple?style=for-the-badge)

## ✨ Features

- 🧙‍♀️ **Mystical Interface**: Beautiful cyber witch theme with glowing effects
- 🔒 **Secure Password Generation**: Cryptographically strong passwords
- 🎛️ **Customizable Options**:
  - Password length (8-64 characters)
  - Ancient Runes (A-Z)
  - Moon Script (a-z) 
  - Mystic Numbers (0-9)
  - Dark Symbols (!@#$%)
- 📋 **One-Click Copy**: Instantly copy passwords to clipboard
- 🌟 **Visual Feedback**: Magical animations and glow effects
- ⚡ **Fast & Lightweight**: Instant password generation

## 🎨 Screenshots

*Beautiful cyber witch interface with purple gradients and mystical elements*

## 🚀 Installation

### Chrome/Edge (Chromium)
1. Download or clone this repository
2. Open Chrome/Edge and navigate to `chrome://extensions/`
3. Enable "Developer mode" in the top right
4. Click "Load unpacked" and select the project folder
5. The Cyber Witch icon will appear in your toolbar! 🧙‍♀️

### Firefox
1. Download or clone this repository
2. Open Firefox and navigate to `about:debugging`
3. Click "This Firefox" → "Load Temporary Add-on"
4. Select the `manifest.json` file
5. The extension will be loaded temporarily

## 🛠️ Development

### Project Structure
```
cyber-witch-password-generator/
├── manifest.json          # Extension configuration
├── src/
│   ├── popup/
│   │   ├── popup.html     # Main interface
│   │   ├── popup.css      # Cyber witch styling
│   │   └── popup.js       # Password generation logic
│   ├── background/
│   │   └── background.js  # Service worker
│   └── assets/
│       └── icons/         # Witch hat icons
└── README.md
```

### Local Development
```bash
# Clone the repository
git clone https://github.com/yourusername/cyber-witch-password-generator.git
cd cyber-witch-password-generator

# Load in browser (see installation steps above)
```

### Technologies Used
- **HTML5/CSS3**: Modern interface with gradients and animations
- **Vanilla JavaScript**: Lightweight, no dependencies
- **Web Extensions API**: Cross-browser compatibility
- **SVG Icons**: Scalable witch hat branding

## 🎯 Usage

1. **Click the witch hat icon** in your browser toolbar
2. **Adjust spell length** using the mystical slider (8-64 characters)
3. **Select character types** you want in your password:
   - ✨ Ancient Runes (Uppercase letters)
   - 🌙 Moon Script (Lowercase letters)  
   - 🔢 Mystic Numbers (Numbers)
   - ⚡ Dark Symbols (Special characters)
4. **Cast your spell** by clicking the "🧙‍♀️ Cast Spell" button
5. **Copy your enchanted password** with the "📋 Copy Spell" button

## 🔐 Security

- Uses `crypto.getRandomValues()` for cryptographically secure randomness
- No passwords are stored or transmitted
- Runs entirely locally in your browser
- Minimal permissions required (clipboard access only)

## 🎨 Customization

The extension uses a purple-based color palette that can be customized in `popup.css`:

```css
/* Primary colors */
--witch-purple: #9d4edd;
--dark-purple: #6a0572;
--light-purple: #c77dff;
--background: linear-gradient(135deg, #1a0033, #330066, #000033);
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

### Development Guidelines
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by the mystical world of cyber witches and digital magic
- Built with love for password security and beautiful UIs
- Special thanks to the web extensions community

## 📞 Support

If you encounter any issues or have questions:
- Open an issue on GitHub
- Check the browser console for error messages
- Ensure you have the latest version of your browser

---

**May your passwords be strong and your data secure! 🔮✨**

*Made with 💜 by the cyberwitch*