<?php

namespace App\Jobs;

use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use App\Mail\SendCallInviteMail;
use Mail;
use Log;

class CallConversationJob implements ShouldQueue
{
    use Queueable;

    /**
     * Create a new job instance.
     */
    public function __construct(
        public $data,
        public $user
    )
    {}

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        if($this->data['eventType'] == 'joined channel'){

            Mail::to($this->user->email)->send(new SendCallInviteMail($this->data, $this->user));

        }else if($this->data['eventType'] == 'leave channel'){

        }
    }
}
