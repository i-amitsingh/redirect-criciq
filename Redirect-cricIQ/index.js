const playStoreUrl =
  "https://play.google.com/store/apps/details?id=com.sportzengage.criciq";
const appStoreUrl =
  "https://apps.apple.com/in/app/criciq-your-ai-cricket-buddy/id6759147049";

const userAgent = navigator.userAgent.toLowerCase();

let redirectUrl = playStoreUrl;

if (/iphone|ipad|ipod/.test(userAgent)) {
  redirectUrl = appStoreUrl;
} else if (/android/.test(userAgent)) {
  redirectUrl = playStoreUrl;
}

let timeLeft = 5;
const timerElement = document.querySelector(".timer b");

const countdown = setInterval(() => {
  timeLeft--;
  if (timerElement) timerElement.textContent = timeLeft;

  if (timeLeft <= 0) {
    clearInterval(countdown);
    window.location.href = redirectUrl;
  }
}, 1000);
