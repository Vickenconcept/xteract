<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{$flow->page_title}}</title>

    <link rel="stylesheet" href="{{ asset('css/flow.css') }}">
    <link rel="stylesheet" href="{{ asset('css/player.css') }}">
    <link rel="stylesheet" href="{{ asset('css/light.css') }}">
    @vite('resources/css/app.css')

    <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.1.1/jquery.min.js"></script>
</head>
<body>
    <div id="container" class="absolute inset-0 flex justify-center page_container" style="overflow: hidden auto; display: flex;">
        <div id="layout" style="" class="w-full md:m-auto md:flex flex-col justify-center">
            <div id="flowEmbed" style="border-radius: 3px; background: transparent; height: 620px; width: 360px;" class="w-full h-full m-auto overflow-hidden flex-0 relative mb-3">
                <iframe title="Flow preview" src="{{ route('flow.render', ['flowHash' => $flow->flow_hash]) }}" scrolling="no" frameborder="0" style="width: 100%; height: 100%; border-radius: inherit;"></iframe>
            </div>
            <div id="more" class="text-white md:flex self-center md:block hidden">
                <div id="description" class="mb-8">
                    <h1 class="font-bold text-3xl mb-2">{{$flow->page_title}}</h1>
                    <p>{{ $flow->page_description }}</p>
                </div>

                @if($flow->display_allow_sharing)
                <div id="social" class="flex justify-center md:-mx-2 mb-4">
                    <a href="https://www.facebook.com/sharer/sharer.php?u={{ route('flow.preview', ['urlTag' => $flow->url_tag]) }}" target="_blank" rel="noopener noreferrer nofollow" class="text-white" style="background: #000">
                    <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.5" stroke="var(--color)" fill="none" stroke-linecap="round" stroke-linejoin="round">
                        <title>Share on Facebook</title>
                        <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                        <path d="M7 10v4h3v7h4v-7h3l1 -4h-4v-2a1 1 0 0 1 1 -1h3v-4h-3a5 5 0 0 0 -5 5v2h-3"></path>
                    </svg>
                    </a>

                    <a href="https://twitter.com/intent/tweet?url={{ route('flow.preview', ['urlTag' => $flow->url_tag]) }}&amp;title={{ $flow->page_title }}" target="_blank" rel="noopener noreferrer nofollow" class="text-white" style="background: #000">
                    <!-- <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.5" stroke="var(--color)" fill="none" stroke-linecap="round" stroke-linejoin="round">
                        <title>Share on Twitter</title>
                        <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                        <path d="M22 4.01c-1 .49 -1.98 .689 -3 .99c-1.121 -1.265 -2.783 -1.335 -4.38 -.737s-2.643 2.06 -2.62 3.737v1c-3.245 .083 -6.135 -1.395 -8 -4c0 0 -4.182 7.433 4 11c-1.872 1.247 -3.739 2.088 -6 2c3.308 1.803 6.913 2.423 10.034 1.517c3.58 -1.04 6.522 -3.723 7.651 -7.742a13.84 13.84 0 0 0 .497 -3.753c-.002 -.249 1.51 -2.772 1.818 -4.013z"></path>
                    </svg> -->
                        <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" id="Layer_1" width="24" height="24" viewBox="0 0 24 24" fill="#fff" style="enable-background:new 0 0 24 24;" xml:space="preserve"><path d="M14.095479,10.316482L22.286354,1h-1.940718l-7.115352,8.087682L7.551414,1H1l8.589488,12.231093L1,23h1.940717  l7.509372-8.542861L16.448587,23H23L14.095479,10.316482z M11.436522,13.338465l-0.871624-1.218704l-6.924311-9.68815h2.981339  l5.58978,7.82155l0.867949,1.218704l7.26506,10.166271h-2.981339L11.436522,13.338465z"/></svg>
                    </a>

                    <a href="https://wa.me/?text={{ route('flow.preview', ['urlTag' => $flow->url_tag]) }}" target="_blank" rel="noopener noreferrer nofollow" class="text-white" style="background: #000">
                    <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.5" stroke="var(--color)" fill="none" stroke-linecap="round" stroke-linejoin="round">
                        <title>Share on WhatsApp</title>
                        <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                        <path d="M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9"></path>
                        <path d="M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1"></path>
                    </svg>
                    </a>

                    <a href="https://www.linkedin.com/sharing/share-offsite/?url={{ route('flow.preview', ['urlTag' => $flow->url_tag]) }}" target="_blank" rel="noopener noreferrer nofollow" class="text-white" style="background: #000">
                    <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.5" stroke="var(--color)" fill="none" stroke-linecap="round" stroke-linejoin="round">
                        <title>Share on LinkedIn</title>
                        <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                        <rect x="4" y="4" width="16" height="16" rx="2"></rect>
                        <line x1="8" y1="11" x2="8" y2="16"></line>
                        <line x1="8" y1="8" x2="8" y2="8.01"></line>
                        <line x1="12" y1="16" x2="12" y2="11"></line>
                        <path d="M16 16v-3a2 2 0 0 0 -4 0"></path>
                    </svg>
                    </a>

                    <a href="https://pinterest.com/pin/create/button/?url={{ route('flow.preview', ['urlTag' => $flow->url_tag]) }}&amp;description={{ $flow->page_description }}&amp;media={{ route('flow.preview', ['urlTag' => $flow->url_tag]) }}" target="_blank" rel="noopener noreferrer nofollow" class="text-white" style="background: #000">
                    <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.5" stroke="var(--color)" fill="none" stroke-linecap="round" stroke-linejoin="round">
                        <title>Share on Pinterest</title>
                        <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                        <line x1="8" y1="20" x2="12" y2="11"></line>
                        <path d="M10.7 14c.437 1.263 1.43 2 2.55 2c2.071 0 3.75 -1.554 3.75 -4a5 5 0 1 0 -9.7 1.7"></path>
                        <circle cx="12" cy="12" r="9"></circle>
                    </svg>
                    </a>

                    <a data-toggle="modal" data-target="#copySharableLink" onclick="$('#flowShareLink').val('{{ route('flow.preview', ['urlTag' => $flow->url_tag]) }}')" style="cursor: pointer; background: #000" class="text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" stroke-width="1.5" stroke="var(--color)" fill="none" stroke-linecap="round" stroke-linejoin="round">
                        <title>Direct Link</title>
                        <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                        <path d="M10 14a3.5 3.5 0 0 0 5 0l4 -4a3.5 3.5 0 0 0 -5 -5l-.5 .5"></path>
                        <path d="M14 10a3.5 3.5 0 0 0 -5 0l-4 4a3.5 3.5 0 0 0 5 5l.5 -.5"></path>
                    </svg>
                    </a>
                </div>
                @endif

                <div style="width: 200px; display: flex">
                    {!! QrCode::size(150)->generate(route('flow.preview', ['urlTag' => $flow->url_tag])); !!}
                </div>
            </div>
        </div>
    </div>

    <script>
        // Record views #done, clicks
        $(function(){
            $.ajax({
                method: 'post',
                url: "/api/flow-stat/store?statType=views&flow={{$flow->flow_hash}}",
                success: function(res){},
                error: function(err){
                    console.log(err)
                }
            })

            $('iframe')
                .contents()
                .find('.editor-wrapper')
                .on('click', function(){
                    $.ajax({
                        method: 'post',
                        url: "/api/flow-stat/store?statType=clicks&flow={{$flow->flow_hash}}",
                        success: function(res){},
                        error: function(err){
                            console.log(err)
                        }
                    })
                })
        })
    </script>
</body>
</html>