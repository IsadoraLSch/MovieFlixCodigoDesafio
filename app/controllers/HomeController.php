<?php
class HomeController {
    public function index() {
        $movieModel = new Movie();
        $genreModel = new Genre();

        $movies = $movieModel->all();
        $genres = $genreModel->all();

        ob_start();
        require __DIR__ . '/../views/layout/header.php';
        require __DIR__ . '/../views/home.php';
        require __DIR__ . '/../views/layout/footer.php';
        return ob_get_clean();
    }
}