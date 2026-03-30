<?php

namespace App\Http\Controllers;

use App\Models\AssetLibrary;
use App\Models\Flow;
use App\Models\FlowAudience;
use App\Models\FlowInteraction;
use App\Models\AppNotification;
use App\Models\Widget;
use App\Models\Integration;
use App\Http\Resources\FlowResource;
use App\Services\FileHandler;
use App\Services\TwilioService;
use App\Services\AgoraService;
use App\Jobs\SendSmsJob;
use App\Jobs\MakePhoneCallJob;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Log;

class FlowController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $type = $request->query('type');

        $flows = new Flow;

        $flows = $flows->where('user_id', $user->id)->latest();

        if(isset($type) && $type == 'select'){
            $flows = $flows->get();
        }else {
            $flows = $flows->paginate(20);
        }

        return FlowResource::collection($flows);
    }

    public function store(Request $request)
    {
        $data = $request->all();
        $user = $request->user();

        $request->validate([
            'urlTag' => ['required','string','unique:flows,url_tag']
        ]);
        $rand = rand(1111, 9999).date('dm');

        Flow::create([
            'name' => $data['flowName'],
            'url_tag' => $data['urlTag'],
            'page_title' => 'Interface page title',
            'flow_elements' => $data['flowElements'],
            'user_id' => $user->id,
            'flow_hash' => $rand
        ]);

        return response()->json([
            'message' => 'Interface saved succeddful'
        ],201);
    }

    public function show(string $id)
    {
        $flow = Flow::findOrFail($id);
        $flowAudience = FlowAudience::where('flow_id', $id)->count();

        return (new FlowResource($flow))->additional(['meta' => [
            'audience' => $flowAudience,
        ]]);;
    }

    public function update(Request $request, string $id)
    {
        $flow = Flow::findOrFail($id);

        $data = $request->all();
        $user = $request->user();

        if($data['url_tag'] != $flow->url_tag){
            $request->validate([
                'url_tag' => ['required','string','unique:flows,url_tag']
            ]);
        }

        $flow->update([
            'name' => $data['name'],
            'url_tag' => $data['url_tag'],
            'page_title' => $data['page_title'],
            'flow_elements' => $data['flow_elements'],
            'published' => $data['published'],
            'page_description' => $data['page_description'],
            'page_content' => $data['page_content'],
            'widget_id' => $data['widget_id'],
            'visibility_onpage_load' => $data['visibility_onpage_load'],
            'visibility_onpage_exit' => $data['visibility_onpage_exit'],
            'visibility_onscroll_percent' => $data['visibility_onscroll_percent'],
            'visibility_onclick' => $data['visibility_onclick'],
            'display_position' => $data['display_position'],
            'display_as_modal' => $data['display_as_modal'],
            'display_auto_expand' => $data['display_auto_expand'],
            'display_allow_sharing' => $data['display_allow_sharing'],
            'display_allow_fullscreen' => $data['display_allow_fullscreen'],
            'display_allow_close' => $data['display_allow_close'],
            'google_analytics_code' => $data['google_analytics_code'],
            'facebook_analytics_code' => $data['facebook_analytics_code'],
            'other_script_code' => $data['other_script_code'],
        ]);

        if($data['widget_id'])
            Widget::where('id', $data['widget_id'])->update(['flow_id' => $id]);
        else
            Widget::where('flow_id', $id)->update(['flow_id' => null]);

        return response()->json([
            'message' => 'Interface updated successful'
        ],201);
    }

    public function duplicate(Request $request, string $id)
    {
        $flow = Flow::findOrFail($id);
        $newFlow = $flow->replicate();
        $newFlow->name = 'Copy of '.$flow->name;
        $newFlow->views = 0;
        $newFlow->clicks = 0;
        $newFlow->audience = 0;
        $newFlow->conversion = 0;
        $newFlow->url_tag = Str::random(6);
        $newFlow->flow_hash = rand(1111, 9999).date('dm');
        $newFlow->widget_id = null;
        $newFlow->user_id = $request->user()->id;
        $newFlow->save();

        return response()->json([
            'message' => 'Interface duplicated successful'
        ],201);
    }

    public function destroy(string $id)
    {
        $flow = Flow::findOrFail($id);
        FlowInteraction::where('flow_id', $id)->delete();
        $flow->delete();

        return response()->json([
            'message' => 'Interface deleted successful'
        ],201);
    }

    public function render(string $flowHash)
    {
        $flow = Flow::where('flow_hash', $flowHash)
            ->with('user')
            ->first();

        if($flow){
            $integration = new Integration;
            $twilio = $integration->where('name', 'Twilio')->where('user_id', $flow->user_id)->first();
            $agora = $integration->where('name', 'Agora')->where('user_id', $flow->user_id)->first();

            return view('flow-render', compact('flow','agora','twilio'));
        }
    }

    public function preview(string $urlTag)
    {
        $flow = Flow::where('url_tag', $urlTag)->first();

        if($flow){
            if($flow->published)
                return view('flow-preview', compact('flow'));
            else
                return redirect()->route('unpublished');
        }else {
            return view('app');
        }
    }

    public function storeStats(Request $request)
    {
        $statType = $request->query('statType');
        $flowHash = $request->query('flow');

        $flow = Flow::where('flow_hash', $flowHash);

        if($flow->first()){
            switch ($statType) {
                case 'views':
                    $flow->update(['views' => $flow->first()->views +1]);
                    break;

                case 'clicks':
                    $flow->update(['clicks' => $flow->first()->clicks +1]);
                    break;
            }

            AppNotification::create([
                'type' => $statType,
                'message' => 'You have new '.$statType.'.',
                'seen' => false,
                'user_id' => $flow->first()->user_id,
            ]);
        }

        return response()->json([
            'message' => 'Stat saved successful'
        ]);
    }

    public function storeEngagement(Request $request, $flowHash)
    {
        $data = $request->all();

        $flow = Flow::where('flow_hash', $flowHash)->first();

        if(!$flow){
            return response()->json([
                'message' => 'Invalid flow'
            ],422);
        }

        $this->storeAudience($data, $flow);

        $this->storeInteraction($data, $flow);

        return response()->json([
            'message' => 'Saved successful'
        ]);
    }

    public function storeAudience($data, $flow)
    {
        $audience = FlowAudience::where('email', $data['email'])
            ->where('flow_id', $flow->id)
            ->first();

        if(!$audience){
            FlowAudience::create([
                'flow_id' => $flow->id,
                'name' => $data['name'],
                'email' => $data['email'],
                'device' => null,
                'active_block_type' => $data['active_block_type'],
                'blocks_is' => $data['blocks_is'],
            ]);

            AppNotification::create([
                'type' => 'Audience',
                'message' => 'You have a new audience.',
                'seen' => false,
                'user_id' => $flow->user_id,
            ]);
        }

        return true;
    }

    public function storeInteraction($data, $flow)
    {
        FlowInteraction::create([
            'flow_id' => $flow->id,
            'title' => $data['title'],
            'email' => $data['email'],
            'phone' => $data['phone'],
            'message' => $data['message'],
            'active_block_type' => $data['active_block_type'],
            'blocks_is' => $data['blocks_is'],
        ]);

        AppNotification::create([
            'type' => 'Interaction',
            'message' => 'You have a new interaction with '. $data['email'] .'.',
            'seen' => false,
            'user_id' => $flow->user_id,
        ]);

        return true;
    }

    public function storeFeedback(Request $request, $flowHash)
    {
        $flow = Flow::where('flow_hash', $flowHash)->first();
        if(!$flow){
            return response()->json([
                'message' => 'Invalid flow'
            ],422);
        }

        $file = $request->file('file');
        $feedbackType = $request->feedbackType;

        if($feedbackType != 'text'){
            try {
                $fileHandler = new FileHandler();
                $response = $fileHandler->handle($file, 'save', 'asset-uploads');
            }catch (\Throwable $th) {
                Log::info($th);
                return response()->json([
                    'message' => $th->getMessage()
                ],422);
            }

            AssetLibrary::create([
                'original_name' => $response['originalName'],
                'mime_type' => $response['mimeType'],
                'file_size' => $response['fileSize'],
                'file' => $response['relativePath'],
                'asset_category' => 'feedback',
                'user_id' => $flow->user_id
            ]);
        }

        FlowInteraction::create([
            'flow_id' => $flow->id,
            'title' => $request->title,
            'email' => null,
            'phone' => null,
            'message' => $feedbackType == 'text' ? $request->message : $response['relativePath'],
            'active_block_type' => $request->active_block_type,
            'blocks_is' => $request->blocks_is,
        ]);

        AppNotification::create([
            'type' => 'Feedback',
            'message' => 'You have a new feedback.',
            'seen' => false,
            'user_id' => $flow->user_id,
        ]);

        return response()->json([
            'message' => 'Saved successful'
        ]);
    }

    public function sendSMS(Request $request, $flowHash)
    {
        $data = $request->validate([
            'message' => ['required','string','min:3'],
            'phone' => ['required','string'],
            'recipientNumber' => ['required','string']
        ]);

        $flow = Flow::where('flow_hash', $flowHash)->first();
        if(!$flow){
            return response()->json([
                'message' => 'Invalid flow.'
            ],422);
        }

        $integration = Integration::where('user_id', $flow->user_id)
            ->where('name', 'Twilio')
            ->first();
        if(!$flow){
            return response()->json([
                'message' => 'Invalid integration setup.'
            ],422);
        }

        SendSmsJob::dispatch([
            'integration' => $integration->fields,
            'recipientNumber' => $data['recipientNumber'],
            'message' => $data['message']. 'From '.$request->fullname.' '.$request->phone
        ])->delay(5);

        // Add to audience
        $audience = FlowAudience::where('email', $request->email)
            ->where('flow_id', $flow->id)
            ->first();

        if(!$audience){
            FlowAudience::create([
                'flow_id' => $flow->id,
                'name' => $request->fullname,
                'email' => $request->email,
                'device' => null,
                'active_block_type' => $request->active_block_type,
                'blocks_is' => $request->blocks_is,
            ]);
        }

        // Add to conversation

        return response()->json([
            'message' => 'SMS Sent Successfully'
        ]);
    }

    public function phoneCall(Request $request, $flowHash)
    {
        $data = $request->validate([
            'fullname' => ['required','string','min:3'],
            'email' => ['required','email'],
            'recipientNumber' => ['required','string']
        ]);

        $flow = Flow::where('flow_hash', $flowHash)->first();
        if(!$flow){
            return response()->json([
                'message' => 'Invalid flow.'
            ],422);
        }

        $integration = Integration::where('user_id', $flow->user_id)
            ->where('name', 'Twilio')
            ->first();
        if(!$integration){
            return response()->json([
                'message' => 'Invalid integration setup.'
            ],422);
        }

        MakePhoneCallJob::dispatch([
            'integration' => $integration->fields,
            'recipientNumber' => $data['recipientNumber'],
        ])->delay(5);

        // Add to audience
        $audience = FlowAudience::where('email', $request->email)
            ->where('flow_id', $flow->id)
            ->first();

        if(!$audience){
            FlowAudience::create([
                'flow_id' => $flow->id,
                'name' => $request->fullname,
                'email' => $request->email,
                'device' => null,
                'active_block_type' => $request->active_block_type,
                'blocks_is' => $request->blocks_is,
            ]);
        }

        return response()->json([
            'message' => 'Saved successfully.'
        ],201);
    }

    public function generateAgoraToken(Request $request, $flowHash)
    {
        $flow = Flow::where('flow_hash', $flowHash)->first();

        if(!$flow){
            return response()->json([
                'message' => 'Invalid flow.'
            ],422);
        }

        $data = $request->validate([
            'channel' => ['required','string','min:3'],
            'uid' => ['required','string'],
        ]);

        // Validate Agora Integration Details
        $integration = Integration::where('user_id', $flow->user_id)
            ->where('name', 'Agora')
            ->first();

        if(!$integration){
            return response()->json([
                'message' => 'Invalid integration setup.'
            ],422);
        }

        $integrationFields = json_decode($integration->fields);

        if(!$integrationFields->applicationId || !$integrationFields->certificate){
            return response()->json([
                'message' => 'Agora integration is not setup.'
            ],422);
        }

        // Generate Agora temp token
        try {
            $agoraService = new AgoraService($integrationFields->applicationId, $integrationFields->certificate);
            $token = $agoraService->generateToken($data['channel'], $data['uid']);
        } catch (\Throwable $th) {
            return response()->json([
                'message' => $th->getMessage()
            ],422);
        }

        return response()->json([
            'data' => [
                'token' => $token,
                'appId' => $integrationFields->applicationId
            ] 
        ],201);
    }
}
