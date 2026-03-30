<?php

namespace App\Http\Resources;

use App\Http\Resources\FlowResource;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class WidgetResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'website' => $this->website,
            'layout' => $this->layout,
            'layoutHeight' => $this->layout_height,
            'layoutWidth' => $this->layout_width,
            'logo' => $this->logo,
            'appId' => $this->app_id,
            'flow' => new FlowResource($this->flow),
            'flowId' => $this->flow_id
        ];
    }
}
