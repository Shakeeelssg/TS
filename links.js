// Paste your real URLs between the quotes. Empty ones scroll to the contact section.
const LINKS={linkedin:"",facebook:"",instagram:"",social:"",fair0:"",fair1:"",fair2:""};
document.querySelectorAll("[data-link]").forEach(a=>{const u=LINKS[a.dataset.link];if(u){a.href=u;a.target="_blank";a.rel="noopener"}});
