<?php

namespace App\Http\Controllers;

use App\Models\Widget;
use App\Models\Flow;
use App\Models\FlowAudience;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function cardStats(Request $request)
    {
        $user = $request->user();
        $widgets = Widget::where('user_id', $user->id)->count();
        $flows = Flow::where('user_id', $user->id)->count();
        $audience = FlowAudience::leftJoin('flows','flows.id','=','flow_audiences.flow_id')
                ->where('flows.user_id', $user->id)
                ->count();
        $chatContacts = \App\Models\ChatConversationContact::where('with_user_id', $user->id)->count();

        return response()->json([
            'flows' => $flows,
            'widgets' => $widgets,
            'schedule' => $chatContacts,
            'audience' => $audience
        ]);
    }
}
