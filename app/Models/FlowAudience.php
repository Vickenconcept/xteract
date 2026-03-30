<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class FlowAudience extends Model
{
    protected $fillable = [
        'flow_id',
        'name',
        'email',
        'device',
        'active_block_type',
        'blocks_is',
    ];

    public function flow()
    {
        return $this->belongsTo(\App\Models\Flow::class, 'flow_id');
    }
}
