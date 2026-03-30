<?php

namespace App\Jobs;

use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use App\Services\TwilioService;
use App\Models\Integration;
use App\Models\FlowAudience;

class SendSmsJob implements ShouldQueue
{
    use Queueable;

    /**
     * Create a new job instance.
     */
    public function __construct(
        public $data
    )
    {}

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        try {
            $authFields = json_decode($this->data['integration']);
            $twilioService = new TwilioService($authFields->accountId, $authFields->authToken);
            $twilioService->sendSMS(
                $authFields->twilioPhone, 
                $this->data['recipientNumber'], 
                $this->data['message']
            );
        } catch (\Throwable $th) {
            throw $th;
        }
    }
}
