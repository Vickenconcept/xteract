<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AppNotification extends Model
{
    protected $fillable = [
        'type',
        'message',
        'seen',
        'user_id',
    ];

    protected function casts(): array
    {
        return [
            'seen' => 'boolean',
        ];
    }
}
