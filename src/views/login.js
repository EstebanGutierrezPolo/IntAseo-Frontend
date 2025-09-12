export default function login(){
    console.log('Hello from Login');
    return `
        <h1>LOGIN</h1>
        <a href="/admin/dashboard" data-link>ADMIN</a>
        <a href="/collaborator/dashboard" data-link>COLLABORATOR</a>
    `
}