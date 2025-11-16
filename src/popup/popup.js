// Cyber Witch Password Generator Logic

class CyberWitchPasswordGenerator {
    constructor() {
        this.initializeElements();
        this.bindEvents();
        this.updateLengthDisplay();
    }

    initializeElements() {
        this.lengthSlider = document.getElementById('length');
        this.lengthValue = document.getElementById('lengthValue');
        this.uppercaseCheckbox = document.getElementById('uppercase');
        this.lowercaseCheckbox = document.getElementById('lowercase');
        this.numbersCheckbox = document.getElementById('numbers');
        this.symbolsCheckbox = document.getElementById('symbols');
        this.generateBtn = document.getElementById('generateBtn');
        this.passwordResult = document.getElementById('passwordResult');
        this.copyBtn = document.getElementById('copyBtn');
    }

    bindEvents() {
        this.lengthSlider.addEventListener('input', () => this.updateLengthDisplay());
        this.generateBtn.addEventListener('click', () => this.generatePassword());
        this.copyBtn.addEventListener('click', () => this.copyToClipboard());
        
        // Add visual feedback for checkboxes
        [this.uppercaseCheckbox, this.lowercaseCheckbox, this.numbersCheckbox, this.symbolsCheckbox].forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                const label = e.target.closest('.checkbox-label');
                if (e.target.checked) {
                    label.classList.add('checked');
                } else {
                    label.classList.remove('checked');
                }
            });
        });
        
        // Generate password on Enter key
        document.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.generatePassword();
            }
        });
        
        // Initialize checkbox states
        this.updateCheckboxStates();
    }

    updateLengthDisplay() {
        this.lengthValue.textContent = this.lengthSlider.value;
    }

    updateCheckboxStates() {
        [this.uppercaseCheckbox, this.lowercaseCheckbox, this.numbersCheckbox, this.symbolsCheckbox].forEach(checkbox => {
            const label = checkbox.closest('.checkbox-label');
            if (checkbox.checked) {
                label.classList.add('checked');
            } else {
                label.classList.remove('checked');
            }
        });
    }

    getCharacterSets() {
        const sets = {
            uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
            lowercase: 'abcdefghijklmnopqrstuvwxyz',
            numbers: '0123456789',
            symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?'
        };

        let availableChars = '';
        let requiredChars = [];

        if (this.uppercaseCheckbox.checked) {
            availableChars += sets.uppercase;
            requiredChars.push(this.getRandomChar(sets.uppercase));
        }
        if (this.lowercaseCheckbox.checked) {
            availableChars += sets.lowercase;
            requiredChars.push(this.getRandomChar(sets.lowercase));
        }
        if (this.numbersCheckbox.checked) {
            availableChars += sets.numbers;
            requiredChars.push(this.getRandomChar(sets.numbers));
        }
        if (this.symbolsCheckbox.checked) {
            availableChars += sets.symbols;
            requiredChars.push(this.getRandomChar(sets.symbols));
        }

        return { availableChars, requiredChars };
    }

    getRandomChar(chars) {
        return chars[Math.floor(Math.random() * chars.length)];
    }

    generatePassword() {
        const length = parseInt(this.lengthSlider.value);
        const { availableChars, requiredChars } = this.getCharacterSets();

        if (availableChars.length === 0) {
            this.showSpellMessage('⚠️ Select at least one character type to cast the spell!');
            return;
        }

        let password = '';
        
        // Add required characters first to ensure each type is included
        requiredChars.forEach(char => {
            password += char;
        });

        // Fill the rest with random characters
        for (let i = password.length; i < length; i++) {
            password += this.getRandomChar(availableChars);
        }

        // Shuffle the password to randomize positions
        password = this.shuffleString(password);

        this.passwordResult.value = password;
        this.showSpellMessage('🌟 Enchantment complete! Your spell has been cast!');
        
        // Add magical effect
        this.addMagicalEffect();
    }

    shuffleString(str) {
        const array = str.split('');
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array.join('');
    }

    async copyToClipboard() {
        const password = this.passwordResult.value;
        
        if (!password) {
            this.showSpellMessage('🔮 Cast a spell first, then copy it!');
            return;
        }

        try {
            await navigator.clipboard.writeText(password);
            this.showSpellMessage('📋 Spell copied to your grimoire!');
            
            // Visual feedback
            const originalText = this.copyBtn.textContent;
            this.copyBtn.textContent = '✅ Copied!';
            this.copyBtn.style.background = 'rgba(46, 125, 50, 0.8)';
            
            setTimeout(() => {
                this.copyBtn.textContent = originalText;
                this.copyBtn.style.background = '';
            }, 2000);
            
        } catch (err) {
            this.showSpellMessage('❌ Failed to copy spell. Try again!');
        }
    }

    showSpellMessage(message) {
        this.passwordResult.placeholder = message;
        setTimeout(() => {
            this.passwordResult.placeholder = 'Your enchanted password will appear here...';
        }, 3000);
    }

    addMagicalEffect() {
        // Add a sparkle effect to the generate button
        this.generateBtn.style.transform = 'scale(1.1)';
        this.generateBtn.style.boxShadow = '0 0 20px rgba(157, 78, 221, 0.8)';
        
        setTimeout(() => {
            this.generateBtn.style.transform = '';
            this.generateBtn.style.boxShadow = '';
        }, 300);
    }
}

// Initialize the Cyber Witch Password Generator when the popup loads
document.addEventListener('DOMContentLoaded', () => {
    new CyberWitchPasswordGenerator();
});