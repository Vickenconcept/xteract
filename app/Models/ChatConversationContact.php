<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ChatConversationContact extends Model
{
    protected $fillable = [
        'username',
        'email',
        'u_hash',
        'with_user_id',
        'channel_name' // chat-user2-user3
    ];

    public function user()
    {
        return $this->belongsTo(\App\Models\User::class, 'with_user_id');
    }
}
