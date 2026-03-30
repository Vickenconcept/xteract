<?php

namespace App\Http\Controllers;

use App\Models\AssetLibrary;
use App\Services\FileHandler;
use App\Http\Resources\AssetLibraryResource;
use Illuminate\Http\Request;
use ProtoneMedia\LaravelFFMpeg\Support\FFMpeg;
use Log;

class AssetLibraryController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $category = $request->query('category');

        $assets = new AssetLibrary;

        if(isset($category)){
            $assets = $assets->where('asset_category', $category)
                ->where('user_id', $user->id)
                ->latest()
                ->paginate(20)
                ->withQueryString();
        }else{
            $assets = $assets->where('user_id', $user->id)
                ->latest()
                ->paginate(20);
        }

        return AssetLibraryResource::collection($assets)
            ->additional(['meta' => (object)[
                'categoryTotal' => AssetLibrary::where('asset_category', $category)->where('user_id', $user->id)->count(),
                'totalAsset' => AssetLibrary::where('user_id', $user->id)->count()
            ]]);
    }

    public function store(Request $request)
    {
        $user = $request->user();
        $folder = $request->folder;
        $file = $request->file('file');

        try {
            $fileHandler = new FileHandler();
            $response = $fileHandler->handle($file, 'save', $folder);
        } catch (\Throwable $th) {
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
            'asset_category' => $request->category,
            'user_id' => $user->id
        ]);

        return response()->json([
            'message' => 'Asset uploaded successful'
        ]);
    }

    public function storeRecordedVideo(Request $request)
    {
        $user = $request->user();
        $file = tap($request->file('video'))->store('asset-uploads', 'local_asset');
        $filename = pathinfo($file->hashName(), PATHINFO_FILENAME);

        try {
            FFMpeg::fromDisk("local_asset")
                ->open('asset-uploads/'.$file->hashName())
                ->export()
                ->toDisk('local_asset')
                ->inFormat(new \FFMpeg\Format\Video\X264('libmp3lame', 'libx264'))
                ->save('asset-uploads/'.$filename.'.mp4');

        } catch (\Throwable $th) {
            Log::info($th);
            return response()->json([
                'message' => $th->getMessage()
            ],422);
        }

        AssetLibrary::create([
            'original_name' => $request->name,
            'mime_type' => 'video/mp4',
            'file_size' => $file->getSize(),
            'file' => 'asset-uploads/'.$filename.'.mp4',
            'asset_category' => 'asset',
            'user_id' => $user->id
        ]);

        try {
            $fileHandler = new FileHandler();
            $response = $fileHandler->handle('asset-uploads/'.$filename.'.webm', 'delete');

        } catch (\Throwable $th) {
            Log::info($th);
            return response()->json([
                'message' => $th->getMessage()
            ],422);
        }

        return response()->json([
            'message' => 'Asset uploaded successful',
            'data' => [
                'filePath' => 'asset-uploads/'.$filename.'.mp4'
            ]
        ]);
    }

    public function update(Request $request, string $id)
    {
        $asset = AssetLibrary::findOrFail($id);
        $asset->update([
            'asset_category' => $request->category,
        ]);

        return response()->json([
            'message' => 'Asset moved successful'
        ]);
    }

    public function destroy(string $id)
    {
        $asset = AssetLibrary::findOrFail($id);
        try {
            $fileHandler = new FileHandler();
            $fileHandler->handle($asset->file, 'delete');
        } catch (\Throwable $th) {
            Log::info($th);
            return response()->json([
                'message' => $th->getMessage()
            ],422);
        }
        $asset->delete();

        return response()->json([
            'message' => 'Asset deleted successful'
        ]);
    }
}
