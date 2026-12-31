# ZCOFFE

I have a web application project created in Google Studio (Gemini) that I need to import into Lovable.dev as a fully native, production-ready application. The project is currently packaged as a ZIP file.

### Project Context

- **Source Platform**: Google Studio (Gemini AI-generated code)

- **Format**: ZIP file download

- **Goal**: Full native integration into Lovable.dev environment

### Import Requirements

1. **ZIP Import & Extraction**

   - Upload and extract the ZIP file contents into the Lovable.dev workspace

   - Preserve all directory structures, file hierarchies, and asset paths

   - Maintain all original file names and extensions

2. **Framework & Environment Detection**

   - Automatically detect the framework used (React, Vue, Svelte, vanilla HTML/CSS/JS, etc.)

   - Identify build tools (Vite, Webpack, Parcel, or none)

   - Detect package manager (npm, yarn, pnpm)

   - Recognize all dependencies and devDependencies from package.json

3. **Environment Configuration**

   - Set up the correct Node.js version compatibility

   - Configure the proper build and dev scripts

   - Set up environment variables if detected (.env files)

   - Configure routing if it's a multi-page application

   - Set up proper port configurations

4. **Dependency Management**

   - Install all dependencies cleanly

   - Resolve any version conflicts

   - Update deprecated packages to compatible versions

   - Ensure all peer dependencies are satisfied

5. **Asset Handling**

   - Import all images, fonts, icons, and media files

   - Ensure correct relative/absolute path resolution

   - Optimize assets for web delivery

   - Verify all external CDN links are functional

6. **Code Quality & Compatibility**

   - Fix any Google Studio-specific code that may not be compatible with Lovable.dev

   - Ensure all imports use proper module resolution

   - Convert any non-standard syntax to standard web standards

   - Ensure responsive design works correctly in the new environment

7. **Lovable.dev Native Integration**

   - Make the project fully editable within Lovable.dev's visual editor

   - Ensure components are properly structured for Lovable's component system

   - Set up proper routing compatible with Lovable's navigation

   - Configure for Lovable.dev's deployment pipeline

   - Ensure hot reload and preview functionality works perfectly

8. **Testing & Verification**

   - Verify the app builds successfully without errors

   - Ensure all pages/routes load correctly

   - Test all interactive features and functionality

   - Verify responsive behavior across breakpoints

   - Check that all API calls and external integrations work

9. **Deployment Readiness**

   - Configure for optimal production build

   - Set up proper SEO meta tags and Open Graph data

   - Ensure all security best practices are applied

   - Optimize for Core Web Vitals (performance, accessibility, SEO)

### Specific Instructions

- Do not modify the core functionality or design unless necessary for compatibility

- Preserve all original styling, animations, and interactions

- If the app uses any backend services, configure them properly or set up mock data

- Ensure the project is fully deployable from Lovable.dev with one click

### Deliverable

A fully functional, native Lovable.dev project that runs exactly as it did in Google Studio, with all features intact, fully editable within the Lovable environment, and ready for deployment.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/42d083fe-27bc-40a4-86c7-cd2c97873f54).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
