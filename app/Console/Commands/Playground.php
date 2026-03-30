<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Log;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Cache;

class Playground extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'run:playground';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Command description';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('Playground running...');

        $cacheValue = [
            'status' => 'completed',
            'url' => '/media-uploads/wiggle.mp3'
        ];
        Cache::put('user_2_videoid_eiejjshaywi8393mwsmsbgd', $cacheValue, $seconds = now()->addMinutes(5));

        $cache = Cache::get('user_2_videoid_eiejjshaywi8393mwsmsbgd');
        print_r($cache);
    }
}
