<x-mail::message>
Hello {{$username}}

<p>You have {{$callType == 'video' ? 'a ' : 'an '}} {{ $callType }} call waiting for you from your website {{$website}}.</p>

<p>To join the call, visit {{$url}}</p>

<ul>
    <li>Click on the {{$callType}} call button</li>
    <li>Click the call button to join the call</li>
</ul>

<x-mail::button :url="$url">
Accept Call
</x-mail::button>

Thanks,<br>
{{ config('app.name') }}
</x-mail::message>