/********************VIEW RENDERER FUNCTION******************/

export default function view_renderer(view){

    let app = document.getElementById('app');

    app.innerHTML = view;
}