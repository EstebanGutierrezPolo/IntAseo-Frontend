import router from "./src/router/routes.js";


/******THE ROUTER FUNCTION IS CALLED WHEN THE DOM LOADS*******/
window.addEventListener("DOMContentLoaded", router);
window.addEventListener("hashchange", router);