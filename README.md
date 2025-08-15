<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://aistudio-preprod.corp.google.com/apps/drive/17kqMp9up3JcfMBsBCbE_3EA1k5Pn1pIF?resourceKey=0-PioqNjVXiQnHb4q7JPz2Zg

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`


export PROJECT_ID="mb-poc-352009"
export REGION="us-central1"
export REPOSITORY="cymbal-bank-repo"
export IMAGE_NAME="loan-app-frontend"
gcloud config set project $PROJECT_ID
export REGION="us-central1"
export REPOSITORY="cymbal-bank-ui-los-repo"
export IMAGE_NAME="loan-app-frontend"
gcloud config set project $PROJECT_ID
gcloud artifacts repositories create $REPOSITORY     --repository-format=docker     --location=$REGION     --description="Docker repository for Cymbal Bank app"
gcloud run deploy ${IMAGE_NAME}   --source .   --platform managed   --region ${REGION}   --allow-unauthenticated   --port 8080