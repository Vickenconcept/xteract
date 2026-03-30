<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Integration extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'thumbnail',
        'status',
        'fields',
        'user_id',
        'ref_key'
    ];

    public function user()
    {
        return $this->hasMany(\App\Models\User::class, 'user_id');
    }
}
