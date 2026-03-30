<?php

namespace App\Services;

use Illuminate\Support\Facades\File;
use Exception;
use URL;
use Log;

class FileHandler
{
    public function handle($file, $action, $folder=null)
    {
        if($action === 'save'){
            return $this->saveFormFile($folder, $file);
        }else if($action === 'delete'){
            return $this->deleteFile($file);
        }
    }

    public function validateFile($mimeType, $fileSize)
    {
        $allowedMimeTypes = [
            "image/png",
            "image/jpeg",
            "image/jpg",
            "image/gif",
            "image/webp",
            "audio/mpeg",
            "audio/midi", 
            "audio/x-midi",
            "video/mp4",
            "video/mpeg",
            "video/webm"
        ];

        if(!in_array($mimeType, $allowedMimeTypes)){
            throw new Exception("File type not allowed.");
        }
        if($fileSize > 157286400){ // 50MB max
            throw new Exception("File size is more than 10MB.");
        }
    }

    public function saveFormFile($folder, $file)
    {
        $originalName = $file->getClientOriginalName();
        $mimeType = $file->getMimeType();
        $type = $file->extension();
        $fileSize = $file->getSize();

        // Validate file type
        $this->validateFile($mimeType, $fileSize);

        $file = file_get_contents($file->path());
        $filename = bin2hex(random_bytes(16));
        $relativePath = self::saveToPath($folder, $filename, $type, $file);

        return [
            'originalName' => $originalName,
            'mimeType' => $mimeType,
            'fileSize' => $fileSize,
            'relativePath' => $relativePath,
            'fileUrl' => URL::to($relativePath)
        ];
    }

    public function saveFromUrl($folder, $url, $filename)
    {
        try {
            $absolutePath = public_path($folder);
            $addPath = public_path($folder . $filename);
            $relativePath = $folder . $filename;

            if (!File::exists($absolutePath)) {
                File::makeDirectory($absolutePath, 0755, true);
            }
            Log::debug('Get file content from url... ');
            $file = file_get_contents($url);

            Log::debug('Add file content from url to path... ');
            file_put_contents($addPath, $file);
        } catch (\Throwable $th) {
            throw $th;
        }
        return $relativePath;
    }

    protected static function saveToPath($folder, $filename, $ext, $file)
    {
        $dir = $folder.'/';
        $fileHash = $filename . '.' . $ext;
        $absolutePath = public_path($dir);
        $relativePath = $dir . $fileHash;
        if (!File::exists($absolutePath)) {
            File::makeDirectory($absolutePath, 0755, true);
        }
        file_put_contents($relativePath, $file);
        return $relativePath;
    }

    public function deleteFile($relativePath)
    {
        File::delete(public_path($relativePath));
        return true;
    }

    public function saveBase64File($folder, $file)
    {
        if (preg_match('/^data:image\/(\w+);base64,/', $file, $type)
            || preg_match('/^data:video\/(\w+);base64,/', $file, $type)
            || preg_match('/^data:audio\/(\w+);base64,/', $file, $type)) {
                // take out the base64 encoded text without mimetype
                $file = substr($file, strpos($file, ',') +1);
                // get file extension 
                $type = strtolower($type[1]);
                $file = str_replace(' ', '+', $file);
                $file = base64_decode($file);

                if($file === false) {
                    throw new Exception("base64_decode failed");
                }
        }else {
            throw new Exception("Did not match data URI with file data");
        }
        $filename = bin2hex(random_bytes(16));
        $relativePath = self::saveToPath($folder, $filename, $type, $file);

        return [
            'originalName' => $originalName,
            'mimeType' => $mimeType,
            'fileSize' => $fileSize,
            'relativePath' => $relativePath
        ];
    }

}