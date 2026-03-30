<?php

namespace App\Http\Controllers;

use App\Models\ChatConversationContact;
use App\Models\ChatConversation;
use App\Http\Resources\ChatContactResource;
use Illuminate\Http\Request;

class ChatController extends Controller
{
    public function contacts(Request $request)
    {
        $user = $request->user();

        $contacts = ChatConversationContact::where('with_user_id', $user->id)->get();

        return ChatContactResource::collection($contacts);
    }

    public function setChatUser(Request $request)
    {
        $data = $request->validate([
            'fullname' => ['required','string','min:3'],
            'email' => ['required','email'],
            'message' => ['required','string','min:2'],
            'uid' => ['required'],
        ]);

        $contact = ChatConversationContact::where('email', $data['email'])
            ->where('with_user_id', $data['uid'])
            ->first();

        if(!$contact){
            $contact = ChatConversationContact::create([
                'username' => $data['fullname'],
                'email' => $data['email'],
                'u_hash' => rand(111111, 999999),
                'with_user_id' => $data['uid'],
                'channel_name' => null
            ]);
        }

        ChatConversation::create([
            'from_user_id' => $contact->u_hash,
            'to_user_id' => $data['uid'],
            'message' => $data['message'],
            'with_user_id' => $data['uid']
        ]);

        return response()->json([
            'data' => new ChatContactResource($contact),
            'message' => $data['message']
        ]);
    }

    public function createChannel(Request $request, $recipientId)
    {
        $wuid = $request->query('wuid');

        $contact = ChatConversationContact::updateOrCreate(
            [
                'with_user_id' => $wuid,
                'id' => $recipientId
            ],
            ['channel_name' => 'chat-user'.$recipientId.'-user'.$wuid]
        );

        return new ChatContactResource($contact);
    }

    public function storeMessage(Request $request)
    {
        $data = $request->validate([
            'from_user_id' => ['required'],
            'to_user_id' => ['required'],
            'message' => ['required','string'],
            'with_user_id' => ['required']
        ]);

        ChatConversation::create([
            'from_user_id' => $data['from_user_id'],
            'to_user_id' => $data['to_user_id'],
            'message' => $data['message'],
            'with_user_id' => $data['with_user_id']
        ]);

        return response()->json([
            'message' => 'Stored successful'
        ],204);
    }

    public function chatHistory(Request $request, $recipient)
    {
        $wuid = $request->user();

        $conversations = ChatConversation::where('from_user_id', $recipient)
            ->where('to_user_id', $wuid->id)
            ->orWhere('from_user_id', $wuid->id)
            ->where('to_user_id', $recipient)
            ->with('contactFrom')
            ->get();

        return response()->json([
            'data' => $conversations
        ]);
    }
}
