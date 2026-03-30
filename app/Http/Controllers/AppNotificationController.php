<?php

namespace App\Http\Controllers;

use App\Models\AppNotification;
use App\Http\Resources\AppNotificationResource;
use Illuminate\Http\Request;

class AppNotificationController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $notifications = AppNotification::select('id','type','message','seen','updated_at')
            ->where('user_id', $user->id)
            ->latest()
            ->paginate(20);

        return AppNotificationResource::collection($notifications);
    }

    public function shortlist(Request $request)
    {
        $user = $request->user();
        $notifications = AppNotification::select('id','type','message','seen','updated_at')
            ->where('user_id', $user->id)
            ->latest()
            ->limit(7)
            ->get();

        return AppNotificationResource::collection($notifications);
    }

    public function store(Request $request)
    {
        $user = $request->user();
    }

    public function markAsSeen(Request $request)
    {
        $user = $request->user();
        AppNotification::where('user_id', $user->id)
            ->update([
                'seen' => true
            ]);

        return response()->json([
            'message' => 'Notification mark as seen'
        ]);
    }

    public function unseenChecker(Request $request)
    {
        $user = $request->user();
        $notifications = AppNotification::select('seen','user_id')
            ->where('user_id', $user->id)
            ->where('seen', false)
            ->count();
        
        return $notifications;
    }

    public function destroy($id)
    {
        $notification = AppNotification::findOrFail($id);
        $notification->delete();

        return response()->json([
            'message' => 'Notification deleted successful'
        ]);
    }

    public function bulkDestroy(Request $request)
    {
        $ids = $request->ids;
        if($ids){
            $ids = explode(',', $ids);
            AppNotification::whereIn('id', $ids)->delete();
        }

        return response()->json([
            'message' => 'Notification deleted successful'
        ]);
    }
}
