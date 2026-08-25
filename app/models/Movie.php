<?php
class Movie {
    private $data = [];

    public function __construct() {
        $this->data = [
            1 => [
                'id'=>1,'title'=>'Blade Runner','year'=>1982,'genre'=>'Sci-Fi',
                'duration'=>'117 min','rating'=>8.1,
                'poster'=>'https://upload.wikimedia.org/wikipedia/en/5/53/Blade_Runner_poster.jpg',
                'synopsis'=>'Um caçador de replicantes persegue androides fugitivos em Los Angeles.'
            ],
            2 => [
                'id'=>2,'title'=>'The Matrix','year'=>1999,'genre'=>'Sci-Fi',
                'duration'=>'136 min','rating'=>8.7,
                'poster'=>'https://upload.wikimedia.org/wikipedia/en/c/c1/The_Matrix_Poster.jpg',
                'synopsis'=>'Um programador descobre a natureza simulada da realidade e lidera a resistência.'
            ],
            3 => [
                'id'=>3,'title'=>'Inception','year'=>2010,'genre'=>'Sci-Fi',
                'duration'=>'148 min','rating'=>8.8,
                'poster'=>'https://upload.wikimedia.org/wikipedia/en/7/7f/Inception_ver3.jpg',
                'synopsis'=>'Ladrões invadem sonhos para extrair e plantar informações.'
            ],
            4 => [
                'id'=>4,'title'=>'Spirited Away','year'=>2001,'genre'=>'Animation',
                'duration'=>'125 min','rating'=>8.6,
                'poster'=>'https://upload.wikimedia.org/wikipedia/en/3/30/Spirited_Away_poster.JPG',
                'synopsis'=>'Uma menina entra em um mundo de espíritos e precisa salvar seus pais.'
            ],
        ];
    }

    public function all() {
        return array_values($this->data);
    }

    public function find($id) {
        return $this->data[$id] ?? null;
    }
}