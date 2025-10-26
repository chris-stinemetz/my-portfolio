# Devcontainer setup — my-portfolio

Steps to create and configure this devcontainer (for reuse):

1. Create project (from WSL):
   docker run --rm -it \
    -v "$(pwd):/workspace" \
     -w /workspace \
     --user "$(id -u):$(id -g)" \
    mcr.microsoft.com/devcontainers/javascript-node:dev-22-bullseye \
    sh -c "npm create vite@latest my-portfolio -- --template vanilla-ts"

2. .devcontainer/devcontainer.json (mount host SSH, forward Vite port)

   - remoteUser: node
   - mounts: source=${localEnv:HOME}/.ssh,target=/home/node/.ssh,type=bind
   - forwardPorts: [5173]

3. package.json: dev script -> "vite --host"

4. Rebuild container in VS Code → "Dev Containers: Rebuild Container", then:
   npm run dev
   $BROWSER http://localhost:5173/

5. Troubleshooting:
   - Fix SSH perms: chmod 700 /home/node/.ssh && chmod 600 /home/node/.ssh/\*
   - Clean VS Code Server temp extensions if ENOTEMPTY occurs.
