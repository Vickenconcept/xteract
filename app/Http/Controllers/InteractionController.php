<?php

namespace App\Http\Controllers;

use App\Models\FlowInteraction;
use App\Http\Resources\InteractionResource;
use App\Jobs\ReplyInteractionJob;
use Illuminate\Http\Request;
use \Carbon\Carbon;

class InteractionController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request, $fid)
    {
        $interactions = FlowInteraction::where('flow_id', $fid)
            ->latest()
            ->paginate(20);

        return InteractionResource::collection($interactions);  
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $interaction = FlowInteraction::findOrFail($id);

        $interaction->delete();

        return response()->json([
            'message' => 'Interaction deleted successful'
        ]);
    }

    public function exportToCSV(Request $request, $fid)
    {
        $interactions = FlowInteraction::where('flow_id', $fid)
            ->latest()
            ->get();

        $fileName   = 'interactions_'.Carbon::now().'.csv';
        $headers = array(
            "Content-type"        => "text/csv",
            "Content-Disposition" => "attachment; filename=$fileName",
            "Pragma"              => "no-cache",
            "Cache-Control"       => "must-revalidate, post-check=0, pre-check=0",
            "Expires"             => "0"
        );

        $columns = array('Title','Email','Phone','Answer','Date');
        $callback = function() use($interactions, $columns) {
            $file = fopen('php://output', 'w');
            fputcsv($file, $columns);

            foreach ($interactions as $task) {
                $row['Title'] = $task->title;
                $row['Email'] = $task->email;
                $row['Phone'] = $task->phone;
                $row['Answer'] = $task->message;
                $row['Date'] = $task->created_at->format('Y-m-d');

                fputcsv($file, array($row['Title'], $row['Email'], $row['Phone'], $row['Answer'], $row['Date']));
            }
            fclose($file);
        };

        return response()->streamDownload($callback, 200, $headers);
    }

    public function replyMessage(Request $request, $id)
    {
        $user = $request->user();
        $interaction = FlowInteraction::findOrFail($id);

        $data = $request->validate([
            'replyMessage' => ['required','string']
        ]);

        // Send message
        $payload = [
            'reply' => $data['replyMessage'],
            'replyTo' => $user->email,
            'replyToName' => $user->name,
            'sendTo' => $interaction->email,
            'title' => $interaction->title,
            'answer' => $interaction->message,
        ];

        ReplyInteractionJob::dispatch($payload)->delay(3);

        return response()->json([
            'message' => 'Reply sent successful'
        ]);
    }
}
