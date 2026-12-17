# FreshBite Food Delivery App

A responsive static food-ordering application created for the CI/CD build-artifact experiment.

## Run locally

Open `index.html` in any modern browser. Add meals to the cart, remove them, and place an order to verify the interface.

## CI artifact

The workflow at `.github/workflows/build.yml` verifies the three application files, packages them as `Food-Delivery-App.zip`, and uploads the archive as a GitHub Actions artifact named `Food-Delivery-Build` for seven days.

## Publish to GitHub

Create an empty GitHub repository, then run these commands from this folder (replace the placeholder URL):

```powershell
git init
git add .
git commit -m "Add FreshBite food delivery application"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/Food-Delivery-App.git
git push -u origin main
```

The push triggers the workflow automatically. In the repository's **Actions** tab, open the completed run and download **Food-Delivery-Build** from the Artifacts section.
