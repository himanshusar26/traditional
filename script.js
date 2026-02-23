

// Initialize Lucide Icons
lucide.createIcons();

// State
let currentSize = '1K';
const promptInput = document.getElementById('ai-prompt');
const generateBtn = document.getElementById('generate-btn');
const imageContainer = document.getElementById('image-container');

// Size selection
window.setSize = (size) => {
    currentSize = size;
    document.querySelectorAll('.size-btn').forEach(btn => {
        if (btn.dataset.size === size) {
            btn.classList.add('bg-royal-red', 'text-white', 'shadow-lg');
            btn.classList.remove('bg-white', 'text-royal-red');
        } else {
            btn.classList.remove('bg-royal-red', 'text-white', 'shadow-lg');
            btn.classList.add('bg-white', 'text-royal-red');
        }
    });
};

// Scroll Reveal Logic
const reveal = () => {
    const reveals = document.querySelectorAll('.reveal');
    for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const elementTop = reveals[i].getBoundingClientRect().top;
        const elementVisible = 150;
        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add('active');
        }
    }
};

window.addEventListener('scroll', reveal);
// Initial check
reveal();

// Decorative Sparkles in Cultural Heritage
const sparkleGrid = document.getElementById('sparkle-grid');
if (sparkleGrid) {
    for (let i = 0; i < 100; i++) {
        const sparkle = document.createElement('i');
        sparkle.setAttribute('data-lucide', 'sparkles');
        sparkle.classList.add('text-royal-gold');
        sparkleGrid.appendChild(sparkle);
    }
    lucide.createIcons();
}

// AI Generation Logic
generateBtn.addEventListener('click', async () => {
    const prompt = promptInput.value;
    if (!prompt) return alert('Please describe your dream Poshak');

    const apiKey = window.prompt('Please enter your Gemini API Key (Requires billing enabled):');
    if (!apiKey) return;

    // Show loading state
    generateBtn.disabled = true;
    const originalContent = generateBtn.innerHTML;
    generateBtn.innerHTML = '<i data-lucide="loader-2" class="h-5 w-5 animate-spin"></i> Designing...';
    lucide.createIcons();
    
    imageContainer.innerHTML = `
        <div class="flex flex-col items-center justify-center">
            <div class="relative w-20 h-20 mb-6">
                <div class="absolute inset-0 border-4 border-royal-gold/20 rounded-full"></div>
                <div class="absolute inset-0 border-4 border-royal-red rounded-full border-t-transparent animate-spin"></div>
            </div>
            <h3 class="display text-2xl text-royal-red font-bold mb-2">Crafting Your Vision</h3>
            <p class="serif italic text-gray-500">Our artisans are weaving your digital masterpiece...</p>
        </div>
    `;

    try {
        const ai = new GoogleGenAI({ apiKey });
        const response = await ai.models.generateContent({
            model: 'gemini-3-pro-image-preview',
            contents: {
                parts: [
                    {
                        text: `A highly detailed, royal Rajasthani Poshak for a bride. ${prompt}. Traditional embroidery, gota patti work, vibrant colors, cinematic lighting, 8k resolution, elegant Rajputi style.`,
                    },
                ],
            },
            config: {
                imageConfig: {
                    aspectRatio: "3:4",
                    imageSize: currentSize
                },
            },
        });

        let foundImage = false;
        for (const part of response.candidates?.[0]?.content?.parts || []) {
            if (part.inlineData) {
                const base64Data = part.inlineData.data;
                const imageUrl = `data:image/png;base64,${base64Data}`;
                
                imageContainer.innerHTML = `
                    <div class="h-full w-full relative group">
                        <img src="${imageUrl}" alt="Generated Poshak" class="h-full w-full object-cover">
                        <div class="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                            <a href="${imageUrl}" download="poshak-design.png" class="p-4 rounded-full bg-white text-royal-red">
                                <i data-lucide="download"></i>
                            </a>
                        </div>
                    </div>
                `;
                lucide.createIcons();
                foundImage = true;
                break;
            }
        }

        if (!foundImage) throw new Error('No image generated');

    } catch (err) {
        console.error(err);
        alert('Failed to generate image. Ensure your API key is correct and has billing enabled.');
        imageContainer.innerHTML = `
            <div class="w-24 h-24 rounded-full bg-royal-gold/10 flex items-center justify-center mb-6">
                <i data-lucide="maximize-2" class="h-10 w-10 text-royal-gold opacity-30"></i>
            </div>
            <h3 class="display text-2xl text-royal-red font-bold mb-2">Generation Failed</h3>
            <p class="serif italic text-gray-500">Please check your API key and try again.</p>
        `;
        lucide.createIcons();
    } finally {
        generateBtn.disabled = false;
        generateBtn.innerHTML = originalContent;
        lucide.createIcons();
    }
});
