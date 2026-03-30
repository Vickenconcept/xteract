<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ChatConversation extends Model
{
    protected $fillable = [
        'from_user_id',
        'to_user_id',
        'message',
        'with_user_id'
    ];

    public function user()
    {
        return $this->belongsTo(\App\Models\User::class, 'with_user_id');
    }

    public function contactFrom()
    {
        return $this->belongsTo(\App\Models\ChatConversationContact::class, 'from_user_id');
    }

    public function contactTo()
    {
        return $this->belongsTo(\App\Models\ChatConversationContact::class, 'to_user_id');
    }
}