
<?php
class MovieController {
    public function index() {
        $model = new Movie();
        $items = $model->all();

        ob_start();
        require __DIR__ . '/../views/layout/header.php';
        require __DIR__ . '/../views/movie/index.php';
        require __DIR__ . '/../views/layout/footer.php';
        return ob_get_clean();
    }

    public function show() {
        $id = $_GET['id'] ?? null;
        $model = new Movie();
        $item = $model->find($id);

        if(!$item) {
            http_response_code(404);
            return "Filme não encontrado.";
        }

        ob_start();
        require __DIR__ . '/../views/layout/header.php';
        require __DIR__ . '/../views/movie/show.php';
        require __DIR__ . '/../views/layout/footer.php';
        return ob_get_clean();
    }
}