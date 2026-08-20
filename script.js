function startTalk() {

    document.getElementById("help").scrollIntoView({
        behavior: "smooth"
    });

}


function requestCall() {

    const message = document.getElementById("message");

    message.innerHTML =
        "📞 Your call request has been received. A trained & good person can contact you when someone is available.";

}


function openChat() {

    const message = document.getElementById("message");

    message.innerHTML =
        "💬 Chat support is being prepared. Please stay on this page while we are looking for an available person.";

}


function showSafety() {

    const message = document.getElementById("message");

    message.innerHTML =
        "🛡️ If you are in immediate danger, please contact your local emergency service or go to a safe place with people you trust.";

}


function unsafeHelp() {

    alert(
        "If you are in immediate danger, please contact your local emergency service or a trusted person nearby."
    );

}
