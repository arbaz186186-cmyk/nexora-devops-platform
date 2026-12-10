pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                echo 'Checking out NEXORA source code'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh '''
                    python3 -m venv venv
                    venv/bin/pip install -r requirements.txt
                '''
            }
        }

        stage('Run Tests') {
            steps {
                sh '''
                    venv/bin/python -m unittest discover -s tests -v
                '''
            }
        }

        stage('Build Docker Image') {
            steps {
                sh '''
                    docker build -t nexora-app:latest -f docker/Dockerfile .
                '''
            }
        }

    }

    post {
        success {
            echo 'NEXORA Pipeline completed successfully!'
        }

        failure {
            echo 'NEXORA Pipeline failed. Check the logs.'
        }
    }
}
