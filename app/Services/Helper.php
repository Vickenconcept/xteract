<?php

namespace App\Services;

use FFMpeg;
use FFMpeg\Coordinate\Dimension;
use FFMpeg\Format\Video\X264;

class Helper
{
    public function size($file)
    {
        return filesize(public_path($file));
    }

    public function mimetype($file)
    {
        return mime_content_type(public_path($file));
    }
}