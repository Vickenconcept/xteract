<?php

namespace App\Jobs;

use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use App\Services\TwilioService;

class MakePhoneCallJob implements ShouldQueue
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
            $twilioService->phoneCall(
                $this->data['recipientNumber'],
                $authFields->twilioPhone
            );
        } catch (\Throwable $th) {
            throw $th;
        }
    }
}
