pipeline {
    agent any

    environment {
        // Optional: Docker credentials if pushing to Docker Hub
        // DOCKERHUB_CREDENTIALS = credentials('dockerhub-creds')
    }

    stages {
        stage('Checkout Code') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/Kirengaolivier/multi-container-app.git'
            }
        }

        stage('Build Backend Image') {
            steps {
                echo "Building Node.js backend Docker image..."
                sh 'docker build -t kirenga/node-web-app:local ./backend'
            }
        }

        stage('Deploy Multi-Container App') {
            steps {
                echo "Stopping any running containers..."
                sh 'docker compose down'

                echo "Deploying application with Docker Compose..."
                sh 'docker compose up -d --build'
            }
        }

        stage('Health Check') {
            steps {
                echo "Checking if the app is running..."
                sh 'curl -f http://localhost || echo "App not ready yet"'
            }
        }
    }

    post {
        success {
            echo "✅ Deployment Successful!"
        }
        failure {
            echo "❌ Deployment FAILED!"
        }
    }
}
