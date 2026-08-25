<?php
class Genre {
    private $data = [];
    
    public function _construct(){
        $this->data = [
            ['id'=>1, 'name'=>'Sci-Fi'],
            ['id'=>2, 'name'=>'Action'],
            ['id'=>3, 'name'=>'Drama'],
            ['id'=>4, 'name'=>'Animation'],
        ];
    }
    
    public function all() {
        return $this->data;
    }
}