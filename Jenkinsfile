pipeline {
  agent any
  environment {
    IMAGE = "kirenga/node-web-app:${env.BUILD_NUMBER}"
    DOCKERHUB_REPO = "yourdockerhubuser/node-web-app"
  }
  stages {
    stage('Checkout') {
      steps { checkout scm }
    }
    stage('Build') {
      steps {
        sh "docker build -t ${IMAGE} ./backend"
      }
    }
    stage('Test') {
      steps {
        // add tests if any, e.g. npm test
        echo "No tests configured"
      }
    }
    stage('Push') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'dockerhub-creds', usernameVariable: 'DOCKERHUB_USER', passwordVariable: 'DOCKERHUB_PASS')]) {
          sh "echo $DOCKERHUB_PASS | docker login -u $DOCKERHUB_USER --password-stdin"
          sh "docker tag ${IMAGE} ${DOCKERHUB_REPO}:${env.BUILD_NUMBER}"
          sh "docker push ${DOCKERHUB_REPO}:${env.BUILD_NUMBER}"
        }
      }
    }
    stage('Deploy') {
      steps {
        sh "docker compose pull && docker compose up -d"
      }
    }
  }
}
