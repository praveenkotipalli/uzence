# Deployment Guide

This guide covers how to deploy the React Components Library to various platforms.

## 🚀 Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run storybook` - Start Storybook development server
- `npm run build-storybook` - Build Storybook for production

## 📦 Building for Production

### React App
```bash
npm run build
```
This creates a `build` folder with optimized production files.

### Storybook
```bash
npm run build-storybook
```
This creates a `storybook-static` folder with the Storybook documentation.

## 🌐 Deployment Options

### 1. Vercel (Recommended for Storybook)

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy Storybook:
```bash
npm run build-storybook
vercel --prod storybook-static
```

3. Or connect your GitHub repository to Vercel and set build command to:
```bash
npm run build-storybook
```
And publish directory to: `storybook-static`

### 2. Netlify

1. Build Storybook:
```bash
npm run build-storybook
```

2. Drag and drop the `storybook-static` folder to Netlify

3. Or connect your GitHub repository and set:
   - Build command: `npm run build-storybook`
   - Publish directory: `storybook-static`

### 3. GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to package.json scripts:
```json
{
  "scripts": {
    "deploy-storybook": "npm run build-storybook && gh-pages -d storybook-static"
  }
}
```

3. Deploy:
```bash
npm run deploy-storybook
```

### 4. Chromatic (Storybook Cloud)

1. Install Chromatic:
```bash
npm install --save-dev chromatic
```

2. Get project token from [chromatic.com](https://chromatic.com)

3. Deploy:
```bash
npx chromatic --project-token=<your-token>
```

## 🔧 Environment Variables

No environment variables are required for basic deployment.

## 📁 Project Structure

```
uzence/
├── src/
│   ├── components/          # React components
│   │   ├── InputField.tsx  # Input field component
│   │   ├── DataTable.tsx   # Data table component
│   │   ├── __tests__/      # Component tests
│   │   └── *.stories.tsx   # Storybook stories
│   ├── types/              # TypeScript definitions
│   ├── utils/              # Utility functions
│   ├── Demo.tsx            # Demo page
│   └── App.tsx             # Main app
├── .storybook/             # Storybook configuration
├── public/                 # Static assets
└── build/                  # Production build
└── storybook-static/       # Storybook build
```

## 🎯 Deployment Checklist

- [ ] All tests passing (`npm test`)
- [ ] Production build successful (`npm run build`)
- [ ] Storybook build successful (`npm run build-storybook`)
- [ ] Components working in demo page
- [ ] Storybook stories rendering correctly
- [ ] Responsive design working
- [ ] Accessibility features working

## 🔗 Live Demo URLs

After deployment, you can share these URLs:

- **Main Demo**: `https://your-domain.com` (React app)
- **Storybook**: `https://your-storybook-domain.com` (Component documentation)

## 📱 Mobile Testing

Test the components on mobile devices:
- Responsive design
- Touch interactions
- Accessibility features
- Performance

## 🐛 Troubleshooting

### Build Issues
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Clear npm cache: `npm cache clean --force`

### Storybook Issues
- Update Storybook: `npx storybook@latest upgrade`
- Clear Storybook cache: `rm -rf node_modules/.cache`

### Deployment Issues
- Check build logs for errors
- Verify all dependencies are installed
- Ensure Node.js version compatibility

## 📊 Performance

The components are optimized for:
- Fast loading times
- Minimal bundle size
- Efficient re-rendering
- Accessibility compliance

## 🔒 Security

- No sensitive data in components
- Input validation implemented
- XSS protection through React
- Secure by default

---

For more information, see the main [README.md](./README.md) file.
