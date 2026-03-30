<?php

namespace App\Services;

use Twilio\Rest\Client;
use Twilio\TwiML\MessagingResponse;
use Log;

class TwilioService
{
    public function __construct(
        public $account_sid, 
        public $auth_token
    )
    {}

    public function phoneCall($to_number, $twilio_number)
    {
        $twilio = new Client($this->account_sid, $this->auth_token);

        $call = $twilio->calls->create(
            $to_number, // To
            $twilio_number, // From
            ["url" => "http://demo.twilio.com/docs/voice.xml"]
        );
        
        Log::debug($call->sid);
    }

    public function sendSMS($twilio_number, $recipient_number, $message_body): void
    {
        try {
            $client = new Client($this->account_sid, $this->auth_token);
            $client->messages->create(
                // Where to send a text message (your cell phone?)
                $recipient_number,
                array(
                    'from' => $twilio_number,
                    'body' => $message_body
                )
            );
        } catch (\Throwable $th) {
            throw $th;
        }
    }

    public function recieveReplySMS($message_body = null)
    {
        try {
            // Set the content-type to XML to send back TwiML from the PHP Helper Library
            header("content-type: text/xml");

            $response = new MessagingResponse();
            $response->message($message_body);
        } catch (\Throwable $th) {
            throw $th;
        }

        return $response;
    }
}