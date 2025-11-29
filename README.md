# Machine Forgetting

## Traces of programmed decay and the upheavals of entropy

**🔗 [Live App](https://machine-forgetting-onlytextversion.vercel.app/)**

![Machine Forgetting Screenshot 2](public/mf2.png)



A generative drawing tool exploring computational forgetting, context windows, autoregressive sequences, and the traces of programmed decay. Draw with AI-generated text that fades over time, creating ephemeral visual traces of language and memory.

**Powered by:** Replicate (GPT-OSS-20B) and p5.js

**Concept and development by:** [Marlon Barrios Solano](https://marlonbarrios.github.io/)

**Repository:** [https://github.com/marlonbarrios/machine_forgetting_onlytextversion](https://github.com/marlonbarrios/machine_forgetting_onlytextversion)

## About the Project

### Concept

**Machine Forgetting** is an interactive drawing tool that generates text in the style of Samuel Beckett - sparse, minimal, repetitive, existential - focused on computational dissipation, autoregressive processes, and the inevitability of forgetting in computation. 

The generated text becomes the medium for drawing. As you move your mouse, letters are drawn along your path, creating visual traces that fade over time, mirroring the concept of computational forgetting and memory decay.


![Machine Forgetting Screenshot 1](public/mf1.png)
## Features & Capabilities

### Text Generation
- **Replicate GPT-OSS-20B**: Uses Replicate's streaming API for text generation
- **Beckett-Style Generation**: Texts are generated in Samuel Beckett's sparse, existential style
- **Computational Themes**: All texts explore forgetting in computation, context windows, autoregressive sequences, token limits, and memory constraints
- **Manual Generation**: Press SPACE to generate new text (text is only generated when you press the space bar)

### Multi-Language Support
- **27 Languages Available**: English, Spanish, French, German, Italian, Portuguese, Japanese, Chinese, Korean, Arabic, Turkish, Russian, Dutch, Polish, Swedish, Norwegian, Danish, Finnish, Greek, Hebrew, Ukrainian, Catalan, Vietnamese, Indonesian, Czech, Romanian, Hungarian
- **Language Menu**: Dropdown menu on the landing page (top right) to select your preferred language
- **Fully Translated Interface**: All UI elements, instructions, and system prompts are translated for each language
- **Language-Specific Prompts**: Each language has its own system prompt in the native language, maintaining Beckett's style

### Drawing Experience
- **Text-Based Drawing**: Draw with the generated text as you move your mouse
- **Fading Traces**: Letters fade over 15 seconds, creating ephemeral visual traces
- **Dynamic Typography**: Font size changes based on drawing speed and distance
- **Angle Distortion**: Use arrow keys (up/down) to adjust text angle distortion
- **Letter Lifespan**: Each drawn letter has a 15-second lifespan before fading away



### Visual Elements
- **Home Page**: Landing page with title, subtitle, and instructions
- **Dark/Light Mode**: Toggle between light and dark color schemes (top left button)
- **Status Indicators**: Shows text generation status at the bottom of the screen
- **Home Button**: Return to the landing page and reset the canvas (top right, after first generation)
- **Language Menu**: Select language from dropdown menu (top right on home page)
- **Repository Link**: Click "View on GitHub" in the footer to visit the project repository

### Interaction
- **SPACE**: Generate new text and hide home page
- **Mouse Click & Drag**: Draw with text when text is ready
- **Arrow Keys**: 
  - **UP**: Increase angle distortion
  - **DOWN**: Decrease angle distortion
- **S**: Save the current drawing as PNG
- **DELETE/BACKSPACE**: Clear the canvas

## Installation & Setup

### Prerequisites
- Node.js (version 16 or later recommended)
- Replicate API token

### Installation

1. Clone the repository:
```bash
git clone https://github.com/marlonbarrios/machine_forgetting_onlytextversion.git
cd machine_forgetting_onlytextversion
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
   - Create a `.env` file in the root directory
   - Add your Replicate API token: `VITE_REPLICATE_API_TOKEN=your_replicate_token_here`
   - The token can also be named `REPLICATE_API_TOKEN` (the server checks both)

4. Start the backend server:
```bash
npm run server
```
   The server will run on `http://localhost:3001`

5. Start the development server (in a new terminal):
```bash
npm run dev
```

   Or run both together:
```bash
npm run dev:all
```

6. Open your browser to `http://localhost:5173/`

## Usage Guide

### Getting Started
1. **Select Language**: Use the dropdown menu on the top right of the landing page to select your preferred language
2. **Toggle Theme** (optional): Use the dark/light mode button in the top left to switch color schemes
3. **Generate Text**: Press **SPACE** to generate new text (text is only generated when you press the space bar)
4. **Start Drawing**: Once text is ready, click and drag with your mouse to draw with the generated text

### Drawing
- **Click and Drag**: Move your mouse while holding the button to draw with text
- **Speed Affects Size**: Faster movement creates larger letters
- **Fading Traces**: Letters fade over 15 seconds, creating ephemeral traces
- **Continuous Drawing**: Keep drawing to create layered, overlapping text traces

![Machine Forgetting Screenshot 3](public/mf3.png)

### Controls
- **SPACE**: Generate new text
- **Arrow UP/DOWN**: Adjust angle distortion of text
- **S**: Save current drawing as PNG
- **DELETE/BACKSPACE**: Clear canvas
- **Home Button** (⌂): Return to landing page and reset

## Technology Stack

- **p5.js**: Creative coding framework for drawing and interaction
- **Replicate**: GPT-OSS-20B model for text generation via streaming API
- **Express**: Backend server to proxy Replicate API calls (avoids CORS issues)
- **Vite**: Development server and build tool
- **Node.js**: Backend runtime for the proxy server

## Technical Documentation

### Architecture
- **Frontend**: p5.js sketch running in the browser
- **Backend**: Express server that proxies requests to Replicate API
- **API Proxy**: The backend server handles Replicate API calls to avoid CORS restrictions

### Text Generation
- Uses Replicate's streaming API with the `openai/gpt-oss-20b` model
- Streams text generation in real-time
- System prompts are language-specific and maintain Beckett's sparse, existential style
- Focus on computational themes: forgetting, context windows, autoregressive processes

### Drawing System
- Letters are drawn along mouse path
- Each letter is stored with position, angle, size, and creation timestamp
- Letters fade based on age (15-second lifespan)
- Font size dynamically adjusts based on drawing speed

![Machine Forgetting Screenshot 4](public/mf4.png)

### Language Support
- **27 Languages**: Filtered to languages well-supported by GPT-OSS-20B
- **Full Translations**: All UI elements, instructions, and system prompts translated
- **Native Language Generation**: Text is generated in the selected language using native system prompts

### Project Structure

```
.
├── sketch.js          # Main p5.js sketch with drawing logic
├── server.js          # Express backend server for Replicate API proxy
├── index.html         # HTML entry point
├── style.css          # Styles
├── package.json       # Dependencies and scripts
└── .env              # Environment variables (create this)
```

### Environment Variables

Create a `.env` file with:
```
VITE_REPLICATE_API_TOKEN=your_replicate_api_token_here
```

Or:
```
REPLICATE_API_TOKEN=your_replicate_api_token_here
```

### Available Scripts

- `npm run dev` - Start Vite development server
- `npm run server` - Start Express backend server
- `npm run dev:all` - Start both server and frontend together
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Customization Options

You can customize various aspects:

- **System Prompts**: Modify the `systemPrompt` in the `translations` object for each language
- **Letter Lifespan**: Change `letterLifespan` variable (currently 15000ms)
- **Font Settings**: Adjust `font`, `fontSizeMin`, and `stepSize` variables
- **Visual Styling**: Modify colors, fonts, and UI elements throughout the code

## Important Notes

- The backend server must be running for text generation to work (handles CORS)
- Text generation requires an active Replicate API token
- The model supports 27 languages reliably; others may produce lower quality results
- Drawings are ephemeral - letters fade over time, reflecting the theme of forgetting

## License

MIT License

Copyright (c) 2024 Marlon Barrios Solano

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
