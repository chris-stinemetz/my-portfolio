# My Portfolio

A personal portfolio website built with SvelteKit, showcasing my projects and experience.

## 🚀 Deployment

This site automatically deploys to production at [chris-stinemetz.dev](https://chris-stinemetz.dev) using GitHub Actions.

### Automatic Deployments

- **On push to `main`**: Triggers immediate deployment
- **Daily at 6am UTC**: Automatic rebuild to fetch fresh GitHub data
- **Manual trigger**: Available via GitHub Actions UI

### Workflow

1. Create a feature branch

   ```bash
   git checkout -b feature/my-change
   ```

2. Make changes and test locally

   ```bash
   npm run dev
   ```

3. Build and preview

   ```bash
   npm run build
   npm run preview
   ```

4. Push feature branch

   ```bash
   git push origin feature/my-change
   ```

5. Create and merge Pull Request on GitHub

6. Deployment happens automatically after merge!

## 🛠️ Development

### Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open in browser
npm run dev -- --open
```

### Building

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

## 📦 Tech Stack

- **Framework**: SvelteKit
- **Deployment**: GitHub Pages
- **CI/CD**: GitHub Actions
- **Domain**: chris-stinemetz.dev

## 🔒 Branch Protection

The `main` branch is protected:

- PRs required before merging
- Force pushes blocked
- Branch deletion prevented
- Status checks must pass

---

> This project was created with [`sv`](https://github.com/sveltejs/cli)
