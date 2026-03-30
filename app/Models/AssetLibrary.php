<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class AssetLibrary extends Model
{
    use HasFactory;

    protected $fillable = [
        'original_name',
        'mime_type',
        'file_size',
        'file',
        'asset_category',
        'user_id'
    ];

    public function userFiles()
    {
        return $this->hasMany(\App\Models\User::class, 'user_id');
    }
}
