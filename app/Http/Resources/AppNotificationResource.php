<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Carbon\Carbon;

class AppNotificationResource extends JsonResource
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
            'type' => $this->type,
            'message' => $this->message,
            'seen' => $this->seen,
            'updatedAt' => Carbon::create($this->updated_at)->toFormattedDateString(),
            'daysAgo' => Carbon::create($this->updated_at)->diffForHumans()
        ];
    }
}
