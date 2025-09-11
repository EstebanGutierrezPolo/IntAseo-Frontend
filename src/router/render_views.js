import router from "./routes.js";

/********************VIEW RENDERER FUNCTION******************/

export default function view_renderer(view){
    const app = document.getElementsByTagName('body');
    const new_app = app.createElement('div');
    new_app.setAttribute('id', 'app');
    new_app.innerHTML = view;
    app.appendChild(new_app);
}