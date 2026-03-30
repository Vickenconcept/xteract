<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class VideoScript extends Model
{
    protected $fillable = [
        'topic',
        'content',
        'user_id'
    ];
}
