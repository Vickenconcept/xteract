<?php

namespace App\Jobs;

use Illuminate\Bus\Batchable;   
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use App\Services\EspService;
use Log;

class ExportEspLeadsJob implements ShouldQueue
{
    use Queueable, Batchable, Dispatchable;

    /**
     * Create a new job instance.
     */
    public function __construct(
        public $lead,
        public $provider
    )
    {}

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        try {
            $espService = new EspService($this->lead, $this->provider);
            $espService->handle();
        } catch (\Throwable $th) {
            throw $th;
        }
    }
}
