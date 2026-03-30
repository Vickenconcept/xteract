<?php

namespace App\Http\Controllers;

use App\Models\Integration;
use App\Http\Resources\IntegrationResource;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Log;

class IntegrationController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $user = $request->user();
        $integrations = Integration::where('user_id', $user->id)->get();

        return IntegrationResource::collection($integrations);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $user = $request->user();
        $integrations = json_decode($request->integrations);
        
        foreach ($integrations as $integration) {
            if(!$integration->refKey){
                $integration->refKey = (string) Str::uuid();
            }
            Integration::updateOrCreate(
                [
                    'ref_key' => $integration->refKey,
                    'user_id' => $user->id
                ],
                [
                    'name' => $integration->name,
                    'thumbnail' => $integration->thumbnail,
                    'status' => $integration->status,
                    'fields' => json_encode($integration->fields),
                ]
            );
        }

        return response()->json([
            'message' => 'App connected successful'
        ],201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $integration = Integration::findOrFail($id);
        $integration->status = 'disconnected';
        $fields = json_decode($integration->fields);
        foreach ($fields as $key => $value) {
            $fields->$key = '';
        }
        $integration->fields = json_encode($fields);
        $integration->save();

        return response()->json([
            'message' => 'App disconnected successful'
        ]);
    }
}
