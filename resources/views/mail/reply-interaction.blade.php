<x-mail::message>
<strong>Hello!</strong>

<x-mail::panel>
<strong>{{ $title }}</strong>

{{ $answer }}
</x-mail::panel>

<p>{{ $reply}}</p>

Thanks,<br>
{{ config('app.name') }}
</x-mail::message>