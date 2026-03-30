<?php

namespace App\Http\Controllers;

use App\Models\Integration;
use App\Models\FlowAudience;
use App\Http\Resources\AudienceResource;
use App\Jobs\ExportEspLeadsJob;
use Illuminate\Http\Request;
use Illuminate\Bus\Batch;
use Illuminate\Support\Facades\Bus;
use Carbon\Carbon;
use Throwable;
use Log;

class AudienceController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $source = $request->query('source');

        if($source == 'summary'){
            $fid = $request->query('fid');

            $audience = FlowAudience::where('flow_id', $fid)
                ->latest()
                ->limit(10)
                ->get();
        }else {
            $audience = FlowAudience::leftJoin('flows','flows.id','=','flow_audiences.flow_id')
                ->select('flow_audiences.id','flow_audiences.name','flow_audiences.email','flow_audiences.blocks_is as source','flow_audiences.created_at')
                ->where('flows.user_id', $user->id)
                ->latest()
                ->paginate(20);
        }

        return AudienceResource::collection($audience);        
    }

    public function destroy(string $id)
    {
        $audience = FlowAudience::findOrFail($id);

        $audience->delete();

        return response()->json([
            'message' => 'Audience deleted successful'
        ]);
    }

    public function exportToCSV(Request $request)
    {
        $user = $request->user();

        $audience = FlowAudience::leftJoin('flows','flows.id','=','flow_audiences.flow_id')
                ->select('flow_audiences.name','flow_audiences.email','flow_audiences.blocks_is as source','flow_audiences.created_at')
                ->where('flows.user_id', $user->id)
                ->latest()
                ->get();

        $fileName   = 'audience_'.Carbon::now().'.csv';
        $headers = array(
            "Content-type"        => "text/csv",
            "Content-Disposition" => "attachment; filename=$fileName",
            "Pragma"              => "no-cache",
            "Cache-Control"       => "must-revalidate, post-check=0, pre-check=0",
            "Expires"             => "0"
        );

        $columns = array('Name','Email','Source','Date');
        $callback = function() use($audience, $columns) {
            $file = fopen('php://output', 'w');
            fputcsv($file, $columns);

            foreach ($audience as $task) {
                $row['Name']   = $task->name;
                $row['Email']  = $task->email;
                $row['Source']  = $task->source;
                $row['Date']  = $task->created_at->format('Y-m-d');


                fputcsv($file, array($row['Name'], $row['Email'], $row['Source'], $row['Date']));
            }
            fclose($file);
        };

        return response()->streamDownload($callback, 200, $headers);
    }

    /**
     * Export leads to ESP.
     */
    public function exportToEsp(Request $request)
    {
        $user = $request->user();
        $data = $request->validate([
            'provider' => ['required','string']
        ]);

        $esp = Integration::where('user_id', $user->id)
            ->where('name', $data['provider'])
            ->first();

        if(!$esp){
            return response()->json([
                'message' => 'ESP setup not found. Kindly setup your Email service provider'
            ],422);
        }

        $audiences = $this->getExportAudience($user, [
            'exportType' => $request->exportType,
            'audienceIds' => $request->audienceIds,
            'from' => $request->startDate,
            'to' => $request->endDate,
        ]);

        if(count($audiences->toArray()) > 1000){
            return response()->json([
                'message' => 'Batch export cannot be more than 1000.'
            ],422);
        }

        $providerData = $this->getProviderData($esp, $data['provider']);

        if(!$providerData['key']){
            return response()->json([
                'message' => 'ESP setup not found. Kindly setup your Email service provider'
            ],422);
        }

        // Batching jobs to escape job timeout
        $jobs = [];
        foreach ($audiences->toArray() as $audience) {
            $jobs[] = new ExportEspLeadsJob($audience, $providerData);
        }

        Bus::batch($jobs)
            ->then(function (Batch $batch) use ($user, $providerData){
                // Notify user of export completed succesfully
            })
            ->catch(function (Batch $batch, Throwable $e) use ($user, $providerData){
                // First batch job failure detected...
            })
            ->dispatch();

        return response()->json([
            'message' => 'Export to ESP is being processed'
        ]);
    }

    public function getExportAudience($user, $data)
    {
        $audience = new FlowAudience;

        if($data['exportType'] == 'all'){
            $audiences = $audience->leftJoin('flows','flows.id','=','flow_audiences.flow_id')
                ->select('flow_audiences.name','flow_audiences.email','flow_audiences.blocks_is as source','flow_audiences.created_at')
                ->where('flows.user_id', $user->id)
                ->latest()
                ->get();

        }else if($data['exportType'] == 'selected'){
            $audienceIds = $data['audienceIds'];

            if($audienceIds){
                $audienceIds = explode(',', $audienceIds);
                $audiences = $audience->select('email','name','created_at')
                    ->whereIn('id', $audienceIds)
                    ->get();
            }
        }elseif ($data['exportType'] == 'filtered'){
            $from = $data['from'];
            $to = $data['to'];

            if(isset($from) && isset($to)){
                if(isset($from) && isset($to)){
                    $audience = $audience->whereBetween('flow_audiences.created_at', [$from, $to]);

                    $audiences = $audience->leftJoin('flows','flows.id','=','flow_audiences.flow_id')
                        ->select('flow_audiences.name','flow_audiences.email','flow_audiences.blocks_is as source','flow_audiences.created_at')
                        ->where('flows.user_id', $user->id)
                        ->latest()
                        ->get();
                }
            }
        }

        return $audiences;
    }

    public function getProviderData($espModel, $provider)
    {
        $esp = json_decode($espModel->fields);

        switch ($provider) {
            case 'MailChimp':
                $data = [
                    'key' => $esp->apiKey,
                    'list' => $esp->listId,
                ];
                break;
            
            case 'ActiveCampaign':
                $data = [
                    'key' => $esp->apiKey,
                    'accountUrl' => $esp->accountUrl,
                ];
                break;

            case 'ConvertKit':
                $data = [
                    'key' => $esp->apiKey,
                    'list' => $esp->formId,
                ];
                break;

            case 'GetResponse':
                $data = [
                    'key' => $esp->apiKey,
                    'list' => $esp->listId,
                ];
                break;

            case 'Drip':
                $data = [
                    'key' => $esp->apiKey,
                    'accountId' => $esp->accountId,
                ];
                break;

            case 'HubSpot':
                $data = [
                    'key' => $esp->apiKey,
                    'list' => null,
                ];
                break;

            case 'Autopilot':
                $data = [
                    'key' => $esp->apiKey,
                    'list' => null,
                ];
                break;

            case 'SendInBlue':
                $data = [
                    'key' => $esp->apiKey,
                    'list' => $esp->listId,
                ];
                break;

            case 'Klaviyo':
                $data = [
                    'key' => $esp->apiKey,
                    'list' => $esp->listId,
                ];
                break;

            case 'Twilio':
                $data = [
                    'key' => $esp->authToken,
                    'accountId' => $esp->accountId,
                    'twilioPhone' => $esp->twilioPhone,
                ];
                break;

            case 'Agora':
                $data = [
                    'key' => $esp->applicationId,
                    'list' => $esp->applicationId,
                ];
                break;
        }

        $data['name'] = $provider;

        return $data;
    }
}
