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
                    docker build \
                    -t nexora-app:latest \
                    -t arbaz186/nexora-app:latest \
                    -f docker/Dockerfile .
                '''
            }
        }

        stage('Push to Docker Hub') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'dockerhub-creds',
                        usernameVariable: 'DOCKERHUB_USER',
                        passwordVariable: 'DOCKERHUB_TOKEN'
                    )
                ]) {
                    sh '''
                        set +x
                        echo "$DOCKERHUB_TOKEN" | docker login \
                        -u "$DOCKERHUB_USER" --password-stdin

                        docker push arbaz186/nexora-app:latest

                        docker logout
                    '''
                }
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
