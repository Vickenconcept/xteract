<?php

namespace App\Services;

require 'vendor/autoload.php';

use Illuminate\Support\Facades\Http;
use Exception;
use Log;

class EspService
{
    public function __construct(
        protected array $audience,
        protected array $provider
    )
    {}

    public function handle()
    {
        switch ($this->provider['name']) {
            case 'MailChimp':
                $this->mailchimp();
                break;

            case 'ActiveCampaign':
                $this->activecampaign();
                break;

            case 'ConvertKit':
                $this->convertkit();
                break;

            case 'GetResponse':
                $this->getresponse();
                break;

            case 'Drip':
                $this->drip();
                break;

            case 'HubSpot':
                $this->hubspot();
                break;

            case 'Autopilot':
                $this->autopilot();
                break;

            case 'SendInBlue':
                $this->sendinblue();
                break;

            case 'Klaviyo':
                $this->klaviyo();
                break;

            case 'Twilio':
                $this->twilio();
                break;

            case 'Agora':
                $this->agora();
                break;
        }
    }

    protected function mailchimp(): void
    {
        $explode = explode('-', $this->provider['key']);

        if(count($explode) < 2) {
            throw new Exception("Invalid ApiKey", 1);
        }
        $dc = $explode[1];

        $client = new \MailchimpMarketing\ApiClient();

        $client->setConfig([
            'apiKey' => $this->provider['key'],
            'server' => $dc,
        ]);

        try {
            $client->lists->addListMember($this->provider['list'], [
                "email_address" => $this->audience['email'],
                "status" => "subscribed",
                "merge_fields" => [
                    "FNAME" => $this->getLeadName($this->audience)
                ],
            ]);
        } catch (\Throwable $th) {
            throw $th;
        }
    }

    protected function getresponse(): void
    {
        Http::retry(3, 500)
            ->withHeaders([
                "X-Auth-Token" => "api-key ".$this->provider['key']
            ])
            ->post('https://api.getresponse.com/v3/contacts', [
                "body" => [
                    "name" => $this->audience['name'],
                    "email" => $this->audience['email'],
                    "campaign" => [
                        "campaignId" => $this->provider['list']
                    ]
                ]
            ])
            ->throw()
            ->json();
    }

    protected function activecampaign(): void
    {
        Http::retry(3, 500)
            ->withHeaders([
                "accept" => "application/json",
                "content-type" => "application/json",
                "Api-Token" => $this->provider['key']
            ])
            ->post($this->provider['accountUrl'].'/api/3/contacts', [
                "contact" => [
                    "email" => $this->audience['email'],
                    "firstName" => $this->audience['name'],
                ]
            ])
            ->throw()
            ->json();
    }

    protected function convertkit(): void
    {
        Http::retry(3, 500)
            ->withHeaders([
                "Content-Type" => "application/json; charset=utf-8"
            ])
            ->post('https://api.convertkit.com/v3/forms/'.$this->provider['list'].'/subscribe', [ 
                "api_key" => $this->provider['key'],
                "email" => $this->audience['email'],
            ])
            ->throw()
            ->json();
    }

    protected function drip(): void
    {
        Http::retry(3, 500)
            ->withToken($this->provider['key'])
            ->post('https://api.getdrip.com/v2/'.$this->provider['accountId'].'/subscribers', [ 
                "subscribers" => [[
                    "email" => $this->audience['email'],
                    "first_name" => $this->audience['name']
                ]]
            ])
            ->throw()
            ->json();
    }

    protected function hubspot(): void
    {
        Http::retry(3, 500)
            ->withToken($this->provider['key'])
            ->post('https://api.hubapi.com/crm/v3/objects/contacts', [
                "properties" => [
                    "email" => $this->audience['email'],
                    "firstname" => $this->audience['name'],
                    "lifecyclestage" => "marketingqualifiedlead"
                ]
            ])
            ->throw()
            ->json();
    }

    protected function autopilot(): void
    {
        Http::retry(3, 500)
            ->withHeaders([
                'autopilotapikey' => $this->provider['key'],
                'Content-Type' => 'application/json'
            ])
            ->post('https://api2.autopilothq.com/v1/contact', [ 
                "contact" => [
                    "FirstName" => $this->audience['name'],
                    "Email" => $this->audience['email'],
                ]
            ])
            ->throw()
            ->json();
    }

    protected function sendinblue(): void
    {
        Http::retry(3, 500)
            ->withHeaders([
                'api-key' => $this->provider['key'],
                'Content-Type' => 'application/json'
            ])
            ->post('https://api.brevo.com/v3/contacts', [ 
                "updateEnabled" => false,
                "email" => $this->audience['email'],
                "emailBlacklisted" => false, 
                "smsBlacklisted" => false, 
                "listIds" => [$this->provider['list']]
            ])
            ->throw()
            ->json();
    }

    protected function klaviyo(): void
    {
        Http::retry(3, 500)
            ->post('https://a.klaviyo.com/api/v2/list/'.$this->provider['list'].'/members?api_key='.$this->provider['key'],[
                "profiles" => [
                    ["email" => $this->audience['email']]
                ]
            ])
            ->throw()
            ->json();

    }

    protected function twilio(): void
    {
        
    }

    protected function agora(): void
    {
        
    }

    protected function getLeadName($lead)
    {
        return $lead['name'] ?? substr($lead['email'], 0, strpos($lead['email'], '@'));
    }
}