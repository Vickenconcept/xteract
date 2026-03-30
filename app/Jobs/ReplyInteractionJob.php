<?php

namespace App\Jobs;

use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;

use Mail;
use App\Mail\ReplyInteractionMail;

class ReplyInteractionJob implements ShouldQueue
{
    use Queueable;

    /**
     * Create a new job instance.
     */
    public function __construct(
        public $interaction
    )
    {}

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        Mail::to($this->interaction['sendTo'])->send(new ReplyInteractionMail($this->interaction));
    }
}
