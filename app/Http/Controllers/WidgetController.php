<?php

namespace App\Http\Controllers;

use App\Models\Widget;
use App\Http\Resources\WidgetResource;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class WidgetController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $widgets = new Widget;

        if($request->has('options')) {
            $widgets = $widgets->where('user_id', $user->id)
                ->latest()
                ->get();

            return response()->json([
                'data' => $widgets
            ]);
        }else {
            $widgets = $widgets->where('user_id', $user->id)
                ->latest()
                ->paginate(20);

            return WidgetResource::collection($widgets)
                ->additional(['meta' => (object)[
                    'totalWidgets' => Widget::where('user_id', $user->id)->count(),
                ]]);
        }
    }

    public function store(Request $request)
    {
        $user = $request->user();
        $data = $request->validate([
            'name' => ['string','required'],
            // 'website' => ['string','required','url'],
            'layout' => ['string','required'],
            'layoutHeight' => ['numeric','required'],
            'layoutWidth' => ['numeric','required'],
        ]);

        Widget::create([
            'name' => $data['name'],
            'website' => $request->website,
            'flow_id' => $request->flowId,
            'layout' => $data['layout'],
            'layout_height' => $data['layoutHeight'],
            'layout_width' => $data['layoutWidth'],
            'logo' => $request->logo,
            'app_id' => Str::random(20),
            'user_id' => $user->id
        ]);

        return response()->json([
            'message' => 'Widget created successful'
        ],201);
    }

    public function show($widgetId)
    {
        $widget = Widget::where('app_id', $widgetId)->first();

        if(!$widget) {
            return response()->json([
                'message' => 'Invalid widget.'
            ],422);
        }

        return new WidgetResource($widget);
    }

    public function update(Request $request, string $id)
    {
        $widget = Widget::findOrFail($id);

        $data = $request->validate([
            'name' => ['string','required'],
            // 'website' => ['string','required','url'],
            'layout' => ['string','required'],
            'layoutHeight' => ['numeric','required'],
            'layoutWidth' => ['numeric','required'],
        ]);

        $widget->update([
            'name' => $data['name'],
            'website' => $request->website,
            'layout' => $data['layout'],
            'layout_height' => $data['layoutHeight'],
            'layout_width' => $data['layoutWidth'],
            'logo' => $request->logo,
            'flow_id' => $request->flowId,
        ]);

        return response()->json([
            'message' => 'Widget updated successful'
        ],201);
    }

    public function destroy(string $id)
    {
        $widget = Widget::findOrFail($id);

        $widget->delete();

        return response()->json([
            'message' => 'Widget deleted successful'
        ],201);
    }
}
