# <img src="assets/icon.png" alt="1TamilMV Forge Icon" width="50" height="50" style="vertical-align: middle; margin-bottom: 5px;" /> 1TamilMV Forge

_Improve your movie browsing experience with a clean, responsive grid layout._

## Overview

**1TamilMV Forge** is a lightweight Chrome extension designed to improve the browsing experience on the 1TamilMV website. It transforms the standard movie listings into a clean, modern, and responsive **Grid View**, complete with high-quality movie posters fetched directly from sub-pages.

<p align="center">
  <img src="assets/preview.png" alt="1TamilMV Forge Preview" width="100%">
</p>

## Features

- **Interactive Grid Toggle**: Easily switch between the original list view and a modern card-based grid layout with a single click.
- **Poster Lazy-Loading**: Automatically fetches movie posters from forum topic pages and displays them alongside movie titles.
- **Smart Caching**: Includes a built-in 24-hour cache for poster images using `localStorage`, ensuring lightning-fast subsequent loads.
- **Responsive Design**: Built with CSS Grid to ensure listings look great on all screen sizes.
- **Optimized Listings**: Automatically strips away external links and cleans up movie titles for a clutter-free interface.

## How it Works

1. The extension identifies movie listing containers on the home page.
2. It injects a "Grid View" button into the section headers.
3. Upon clicking, the extension parses the listing, fetches the primary poster from the respective forum topic, and renders a card-based grid with pagination support.

## Installation

As this is currently in development, follow these steps to install it in Chrome:

1. **Clone the repository**:
   ```bash
   git clone https://github.com/KNI9HTMAR3/1tamilmv-forge.git
   ```
2. **Open Chrome Extensions**:
   Navigate to `chrome://extensions/` in your Chrome browser.
3. **Enable Developer Mode**:
   Toggle the **Developer mode** switch in the top right corner.
4. **Load Unpacked**:
   Click the **Load unpacked** button and select the root directory of this project.

## Feature Roadmap

- **Quality Filter**: Show only 4K, 1080p, or HDR content.
- **Language Filter**: Easily isolate Tamil, Telugu, Hindi, or Malayalam content.
- **Search**: Filter currently loaded listings by name in real-time.
- **Magnet Hook**: Add a Magnet link button directly on the grid card.
- **Torrent File**: Add a button to download the `.torrent` file directly.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/KNI9HTMAR3/1tamilmv-forge/issues).
