<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Widget extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'website',
        'layout',
        'layout_height',
        'layout_width',
        'logo',
        'app_id',
        'flow_id',
        'user_id'
    ];

    public function flow()
    {
        return $this->belongsTo(\App\Models\Flow::class, 'flow_id');
    }
}
