<?php

namespace App\Http\Controllers;

use App\Models\Flow;
use App\Models\User;
use App\Jobs\CallConversationJob;
use Illuminate\Http\Request;
use Log;

class WebhookController extends Controller
{
    public function __invoke(Request $request, $provider)
    {
        switch ($provider) {
            case 'agora':
                $this->handleAgora($request->all());
                break;

            case 'widget':
                $flow = Flow::where('flow_hash', $request->flowHash)->first();
                $user = User::find($flow->user_id);

                CallConversationJob::dispatch([
                    'callType' => $request->callType,
                    'flowHash' => $request->flowHash,
                    'visitorHost' => $request->visitorHost,
                    'eventType' => $request->eventType,
                    'urlTag' => $flow->url_tag
                ], $user);
                break;
        }

        return response()->json([
            'message' => 'Received successfully'
        ]);
    }

    public function handleAgora($data)
    {
        // Log::debug(json_encode($data));
    }

    public function handleWidgetNotification($data)
    {
        $data['callType'];
        $data['flowHash'];
        $data['visitorHost'];
        $data['eventType'];

        $flow = Flow::where('flow_hash', $data['flowHash'])->first();
        $user = User::find($flow->user_id);

        $data['urlTag'] = $flow->url_tag;

        CallConversationJob::dispatch($data, $user);
    }
}
