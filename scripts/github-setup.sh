#!/bin/bash

# GitHub Repository Setup Script for 400CRM
set -e

echo "🚀 Setting up GitHub repository for 400CRM..."

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install Git first."
    exit 1
fi

# Check if we're in a git repository
if [ ! -d ".git" ]; then
    echo "📝 Initializing Git repository..."
    git init
else
    echo "✅ Git repository already exists"
fi

# Add all files
echo "📁 Adding all files to Git..."
git add .

# Check if there are any changes to commit
if git diff --staged --quiet; then
    echo "ℹ️  No changes to commit"
else
    # Commit changes
    echo "💾 Committing changes..."
    git commit -m "Initial commit: 400CRM Asset Management CRM

Features:
- Complete React/TypeScript frontend with Tailwind CSS
- Node.js/Express backend with SQL database support
- Docker containerization for development and production
- Comprehensive CRM functionality for asset management
- Authentication, contact management, fund tracking, pipeline management
- Analytics dashboard and reporting capabilities"
fi

# Check if remote origin exists
if git remote get-url origin &> /dev/null; then
    echo "✅ Remote origin already configured"
    REMOTE_URL=$(git remote get-url origin)
    echo "   Current remote: $REMOTE_URL"
else
    echo ""
    echo "🔗 To connect to GitHub, you need to:"
    echo "   1. Create a new repository on GitHub (https://github.com/new)"
    echo "   2. Copy the repository URL"
    echo "   3. Run: git remote add origin <your-repo-url>"
    echo ""
    read -p "Enter your GitHub repository URL (or press Enter to skip): " REPO_URL
    
    if [ ! -z "$REPO_URL" ]; then
        echo "🔗 Adding remote origin..."
        git remote add origin "$REPO_URL"
        echo "✅ Remote origin added: $REPO_URL"
    else
        echo "⏭️  Skipping remote setup. You can add it later with:"
        echo "   git remote add origin <your-repo-url>"
    fi
fi

# Check if we can push
if git remote get-url origin &> /dev/null; then
    echo ""
    read -p "🚀 Push to GitHub now? (y/N): " PUSH_NOW
    
    if [[ $PUSH_NOW =~ ^[Yy]$ ]]; then
        echo "📤 Pushing to GitHub..."
        
        # Get current branch name
        CURRENT_BRANCH=$(git branch --show-current)
        
        # Push to remote
        if git push -u origin "$CURRENT_BRANCH"; then
            echo "✅ Successfully pushed to GitHub!"
            echo "🌐 Your repository should now be available at:"
            REMOTE_URL=$(git remote get-url origin)
            echo "   $REMOTE_URL"
        else
            echo "❌ Failed to push to GitHub. You may need to:"
            echo "   1. Check your GitHub credentials"
            echo "   2. Ensure the repository exists on GitHub"
            echo "   3. Try: git push -u origin main --force (if needed)"
        fi
    else
        echo "⏭️  Skipping push. You can push later with:"
        echo "   git push -u origin main"
    fi
fi

echo ""
echo "🎉 Git setup complete!"
echo ""
echo "📋 Next steps:"
echo "   1. If you haven't already, create a repository on GitHub"
echo "   2. Configure your database settings in server/.env"
echo "   3. Run the application with: ./scripts/docker-dev.sh"
echo "   4. Access your app at http://localhost:5173"
echo ""
echo "📚 Documentation:"
echo "   - README.md - Project overview and setup"
echo "   - INTEGRATION_GUIDE.md - Detailed integration instructions"
echo "   - server/README.md - API documentation"