<?php

namespace App\Services;

include("Agora-tools-master/DynamicKey/AgoraDynamicKey/php/src/RtcTokenBuilder2.php");

use RtcTokenBuilder2;

class AgoraService
{
    public function __construct(
        private $appId,
        private $appCertificate
    )
    {}

    public function generateToken($channelName, $uid)
    {
        // Token validity time in seconds
        $tokenExpirationInSeconds = 3600;
        // The validity time of all permissions in seconds
        $privilegeExpirationInSeconds = 3600;

        // Generate Token
        try {
            $token = RtcTokenBuilder2::buildTokenWithUid(
                $this->appId, 
                $this->appCertificate, 
                $channelName, 
                $uid, 
                RtcTokenBuilder2::ROLE_PUBLISHER, 
                $tokenExpirationInSeconds, 
                $privilegeExpirationInSeconds
            );
        } catch (\Throwable $th) {
            throw $th;
        }

        return $token;
    }
}