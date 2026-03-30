<?php

namespace App\Jobs;

use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use App\Services\FileHandler;
use App\Services\Helper;
use App\Models\AssetLibrary;
use Illuminate\Support\Facades\Cache;
use Log;

class SaveAiVideoToLocalJob implements ShouldQueue
{
    use Queueable;

    public $timeout = 120;

    /**
     * Create a new job instance.
     */
    public function __construct(
        public $video,
    )
    {}

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        Log::info('Started running SaveAiVideoToLocalJob... ');

        $dir = 'asset-uploads/';
        $videoUrlArr = explode('.', $this->video['videoUrl']);
        $videoUrlCnt = count($videoUrlArr) -1;
        $filename = $this->video['videoId'].'.'.$videoUrlArr[$videoUrlCnt];

        try {
            $fileHandler = new FileHandler;
            $filePath = $fileHandler->saveFromUrl($dir, $this->video['videoUrl'], $filename);
            Log::info('Video uploaded... ');

        } catch (\Throwable $th) {
            $cacheValue = [
                'status' => 'failed',
                'url' => null,
                'message' => $th->getMessage()
            ];

            Cache::put('user_'.$this->video['user'].'_videoid_'.$this->video['videoId'], $cacheValue, $seconds = now()->addMinutes(15));
            throw $th;
        }

        try {
            // Get file info
            $helper = new Helper;
            $size = $helper->size($filePath);
            $mimetype = $helper->mimetype($filePath);

            // Save to DB
            AssetLibrary::create([
                'original_name' => $filename,
                'mime_type' => $mimetype,
                'file_size' => $size,
                'file' => $filePath,
                'asset_category' => 'asset',
                'user_id' => $this->video['user']
            ]);
        } catch (\Throwable $th) {
            $cacheValue = [
                'status' => 'failed',
                'url' => null,
                'message' => $th->getMessage()
            ];

            Cache::put('user_'.$this->video['user'].'_videoid_'.$this->video['videoId'], $cacheValue, $seconds = now()->addMinutes(15));
            throw $th;
        }

        $cacheValue = [
            'status' => 'completed',
            'url' => $filePath
        ];
        Cache::put('user_'.$this->video['user'].'_videoid_'.$this->video['videoId'], $cacheValue, $seconds = now()->addMinutes(15));

        Log::info('Video info saved...');
        Log::info('Completed running SaveAiVideoToLocalJob... ');
    }
}
