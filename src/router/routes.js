
/********************VIEWS IMPORTATION******************/
import login from './src/views/login.js';
import dashboard_collaborator from './src/views/collaborator/dashboard_collaborator.js';
import dashboard_admin from './src/views/admin/dashboard_admin.js';


export default function router(){

    const path = window.location.pathname || '/login';

/********************ROUTES DEFINITION******************/
    const routes = {
        '/login': login,
        '/admin/collaborator': dashboard_collaborator,
        '/admin/dashboard': dashboard_admin,
    };

/********************ROUTE VALIDATIONS******************/


}

/*******IT IS STILL BEING IMPLEMENTED ALL ROUTES LOGIC, TRYING TO FIGURE OUT HOW TO RENDER THE VIEW PROPERLY **********/
/***KEEP GOING***/