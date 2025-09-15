import login_image from '../assets/login-variant-woman-sweeping-floor-transparent.jpg';

export default function login(){
    console.log('Hello from Login');
    return `
        <div class="flex justify-center items-center h-full bg-gray-50 p-4">
        <div class="flex flex-col justify-between h-auto  border border-gray-300 shadow-xl rounded-2xl bg-white lg:flex-row" 
             style="box-shadow: 5px 5px 10px rgba(0, 0, 0, 0.5);">
            
            <!-- Imagen -->
            <div class="flex-1 order-2 h-1/2 w-full lg:h-full lg:order-2 flex justify-center items-center">
            <img src="${login_image}"
                alt="Ilustración de limpieza profesional" 
                class="max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl h-auto object-contain rounded-2xl">
          </div>

            <!-- Formulario -->
            <div class="flex-1 flex justify-center items-center order-2 h-auto overflow-y-auto lg:order-1 lg:h-screen">
                <div class="mt-8 p-8 rounded-3xl">
                    
                    <!-- Header -->
                    <div class="mb-8">
                        <h1 id="loginTitle" class="text-3xl font-bold text-gray-900 mb-2 text-center lg:text-left">
                            Bienvenido de vuelta
                        </h1>
                        <p id="loginSubtitle" class="text-gray-600 text-sm text-center mb-8 lg:text-left">
                            Ingresa tus credenciales para acceder al sistema interno.
                        </p>
                    </div>

                    <!-- Formulario -->
                    <form id="loginForm" class="space-y-5 login-form">
                        
                        <!-- Cédula -->
                        <div class="input-group">
                            <label for="cedula" class="block text-sm font-medium text-gray-700 mb-1.5 input-label">
                                Cédula
                            </label>
                            <input id="cedula" 
                                   type="text" 
                                   name="cedula" 
                                   placeholder="Ej: 12345678" 
                                   required 
                                   autocomplete="username"
                                   class="w-full px-4 py-3 text-sm border border-gray-300 rounded-xl outline-none transition-all duration-200 focus:border-transparent focus:ring-2 focus:ring-blue-600 login-input cedula-input">
                        </div>

                        <!-- Contraseña -->
                        <div class="input-group">
                            <label for="password" class="block text-sm font-medium text-gray-700 mb-1.5 input-label">
                                Contraseña
                            </label>
                            <div class="relative password-container">
                                <input id="password" 
                                       type="password" 
                                       name="password" 
                                       placeholder="Ingresa tu contraseña" 
                                       required 
                                       autocomplete="current-password"
                                       class="w-full px-4 py-3 pr-10 text-sm border border-gray-300 rounded-xl outline-none transition-all duration-200 focus:border-transparent focus:ring-2 focus:ring-blue-600 login-input password-input">
                                <button type="button" 
                                        id="togglePassword" 
                                        class="absolute right-3 top-1/2 transform -translate-y-1/2 bg-transparent border-none cursor-pointer text-base text-gray-400 transition-colors duration-200 hover:text-gray-600 toggle-btn"
                                        aria-label="Mostrar contraseña">
                                    👁
                                </button>
                            </div>
                        </div>

                        <!-- Link -->
                        <div class="text-center mb-6">
                            <a href="#" id="forgotPassword" class="text-xs text-blue-600 no-underline transition-colors duration-200 hover:text-blue-800 hover:underline forgot-link">
                                ¿Olvidaste tu contraseña?
                            </a>
                        </div>

                        <!-- Botón -->
                        <button type="submit" 
                                id="loginButton"
                                class="w-full py-3.5 bg-blue-600 text-white text-sm font-medium border-none rounded-xl cursor-pointer transition-all duration-200 shadow-md hover:bg-blue-800 hover:-translate-y-0.5 hover:shadow-lg login-btn submit-btn"
                                style="box-shadow: 0 2px 6px rgba(0,0,0,0.15);">
                            Iniciar Sesión
                        </button>
                    </form>

                    <!-- Footer -->
                    <div class="mt-2 pt-4 border-t border-gray-200 text-center login-footer">
                        <p id="footerText" class="text-xs text-gray-500">
                            © 2025 CleanPro. Todos los derechos reservados.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>
    `
}
