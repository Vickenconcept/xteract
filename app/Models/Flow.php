<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Flow extends Model
{
    protected $fillable = [
        'name',
        'views',
        'clicks',
        'audience',
        'conversion',
        'published',
        'url_tag',
        'page_title',
        'page_description',
        'page_content',
        'widget_id',
        'visibility_onpage_load',
        'visibility_onpage_exit',
        'visibility_onscroll_percent',
        'visibility_onclick',
        'display_position',
        'display_as_modal',
        'display_auto_expand',
        'display_allow_sharing',
        'display_allow_fullscreen',
        'display_allow_close',
        'google_analytics_code',
        'facebook_analytics_code',
        'other_script_code',
        'flow_elements',
        'user_id',
        'flow_hash'
    ];

    protected function casts()
    {
        return [
            'published' => 'boolean',
            'visibility_onpage_load' => 'boolean',
            'visibility_onpage_exit' => 'boolean',
            'visibility_onscroll_percent' => 'boolean',
            'visibility_onclick' => 'boolean',
            'display_as_modal' => 'boolean',
            'display_auto_expand' => 'boolean',
            'display_allow_sharing' => 'boolean',
            'display_allow_fullscreen' => 'boolean',
            'display_allow_close' => 'boolean'
        ];
    }

    public function user()
    {
        return $this->belongsTo(\App\Models\User::class, 'user_id');
    }

    public function audience()
    {
        return $this->hasMany(\App\Models\FlowAudience::class, 'flow_id', 'id');
    }

    public function interaction()
    {
        return $this->hasMany(\App\Models\FlowInteraction::class, 'flow_id', 'id');
    }
}
