
/********************VIEWS IMPORTATION******************/
import login from '../views/login.js';
import dashboard_collaborator from '../views/collaborator/dashboard_collaborator.js';
import dashboard_admin from '../views/admin/dashboard_admin.js';

/*****************RENDERING IMPORTATION*****************/
import view_renderer from './render_views.js';


export default function router(){

    const path = window.location.pathname || '/login';

/********************ROUTES DEFINITION******************/
    const routes = {
        '/login': login,
        '/collaborator/dashboard': dashboard_collaborator,
        '/admin/dashboard': dashboard_admin,
    };

    let view = routes[path] || login;

    view_renderer(view());

/********************ROUTE VALIDATIONS******************/
    
/*******************DOCUMENT DIRECTION******************/

    document.querySelectorAll('[data-link]').forEach(a =>{
        a.onclick = e =>{
            e.preventDefault();
            const url = e.target.getAttribute('href');
            history.pushState(null, null, url);   
            router();  
        }
    })
    
    
}
