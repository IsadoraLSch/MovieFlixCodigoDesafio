<?php
// index.php - Front Controller
session_start();

// Autoload simples para Controller e Models
spl_autoload_register(function($class){
    $paths = ['app/controllers/', 'app/models/'];
    foreach($paths as $p){
        $file = __DIR__ . "/$p[$class].php";
        if(file_exists($file)) {require_once $file; return;}
    }
});

// Roteamento: aceita "controller/action" ou "controller/actionsEid=1"
$route = $_GET['route'] ?? "home/index";
$route = trim($route, '/');
$parts = explode('/', $route);
$controllerName = $parts[0] ?: 'home';
$action = $parts[1] ?? 'index';
$controllerClass = ucfirst($controllerName) . 'Controller';

if(class_exists($controllerClass)){
    $controller = new $controllerClass();
    if(method_exists($controller, $action)){
        echo $controller->$action();
        exit;
    }
}

// 404
http_response_code(404);
echo "Página não encontrada";


?>