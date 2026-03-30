<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{$flow->page_title}}</title>

    <!-- <link href="//vjs.zencdn.net/8.21.1/video-js.min.css" rel="stylesheet">
    <link rel="stylesheet" href="//unpkg.com/videojs-record/dist/css/videojs.record.min.css"> -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH" crossorigin="anonymous">

    <link rel="stylesheet" href="{{ asset('css/flow.css') }}">
    @vite('resources/css/app.css')

    <style>
        body,
        html {
            background: transparent;
            background-color: transparent;
        }
        #flow_creator .ant-layout-content {
            background: transparent;
        }
        #flow_creator .editor-bg {
            max-width: 100%;
            height: 100%;
            position: absolute;
            left: 0px;
            right: 0px;
            margin: 0px auto;
            top: 0px;
            display: flex;
        }
        #flow_creator .editor-bg .editor {
            max-width: 100%;
            min-width: 400px;
            min-height: 100%;
            width: 100%;
            height: 620px;
            border-radius: 0px;
            border: none;
        }
        .editor_target_element,
        .editor_element_wrapper {
            cursor: auto;
        }
    </style>

    <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.1.1/jquery.min.js"></script>

    <!-- <script src="//vjs.zencdn.net/8.21.1/video.min.js"></script>
    <script src="//unpkg.com/videojs-record/dist/videojs.record.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/RecordRTC/5.5.6/RecordRTC.js"></script> -->
    <script type="text/javascript" src="{{asset('js/twilio.min.js')}}"></script>
    <script src="https://download.agora.io/sdk/release/AgoraRTC_N-4.22.0.js"></script>
    <script lang="text/javascript" src="https://cdn.ably.com/lib/ably.min-2.js"></script>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz" crossorigin="anonymous"></script>

    @if($flow->facebook_analytics_code)
        <!--fbpixel-->
        <script type='text/javascript'>!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window, document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init', '{{ $flow->facebook_analytics_code }}');fbq('track', 'PageView');</script><noscript><img height='1' width='1' style='display:none'src='https://www.facebook.com/tr?id={{$flow->facebook_analytics_code}}&ev=PageView&noscript=1'/></noscript>
    @endif
    @if($flow->google_analytics_code)
        <!--gapixel-->
        <script async src='https://www.googletagmanager.com/gtag/js?id={{$flow->google_analytics_code}}'></script><script>window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', '{{$flow->google_analytics_code}}');</script>
    @endif
    @if($flow->other_script_code)
        {! $flow->other_script_code !}
    @endif
</head>

<body style="overflow: hidden; font-family: Inter,sans-serif;">
    <div class="notify-success text-green-500 p-2">
        <div style="display: none" class="notify-success-msg relative z-40 w-full p-2 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700"></div>
    </div>
    <div class="notify-error text-red-500 p-2">
        <div style="display: none" class="notify-error-msg relative z-40 w-full p-2 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700"></div>
    </div>
    <div class="editor-wrapper">
        <div class="editor-bg" id="editor-wrapper-parent" style="margin-left: auto">
            <!-- Embed flow div -->
            <div class="editor-external-wrapper" id="clickable_area" style="position: fixed; inset: 0px; transform: scale(1.04677, 1.04677);">
                {!! $flow->flow_elements !!}
            </div>

            <!-- Video call area -->
            <div class="editor-external-wrapper video-call-area" style="display:none; position: fixed; inset: 0px; transform: scale(1.04677, 1.04677);background-color: rgb(0, 106, 255);">
                <div active_block_type="board" class="editor-board editor shadow-lg" id="editor-wrapper-video" data-custom-width="360" data-custom-height="620" style="background-color: rgb(0, 106, 255);"></div>
                
                <div class="remote_me_holder" id="remote_me_holder" video_call_div="" style="display: flex;height: 70%;">
                    <div class="me_video_holder" id="remote_video"></div>
                    <div class="remote_call_video_holder" id="local_video"></div>
                    <div class="remote_call_screen_video_holder" id="screen_video"></div>
                </div>

                <div class="editor_target_element_container">
                    <div class="flex gap-2" style="z-index: 99999999999999999999;position: absolute;bottom: 30px;justify-content: center;text-align: center;background: #000000b3;padding: 5px;border-radius: 3px;">
                        <button type="button" id="share-video-call" title="Share screen" class="inline-flex items-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-[#0169FD] shadow-xs hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                            <svg class="w-6 h-6 text-blue-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v9m-5 0H5a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1h-2M8 9l4-5 4 5m1 8h.01"/>
                            </svg>
                            <!-- Share -->
                        </button>
                        <button type="button" id="join-video-call" title="Start call" class="inline-flex items-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-[#0169FD] shadow-xs hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                            <svg class="w-6 h-6 text-blue-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.427 14.768 17.2 13.542a1.733 1.733 0 0 0-2.45 0l-.613.613a1.732 1.732 0 0 1-2.45 0l-1.838-1.84a1.735 1.735 0 0 1 0-2.452l.612-.613a1.735 1.735 0 0 0 0-2.452L9.237 5.572a1.6 1.6 0 0 0-2.45 0c-3.223 3.2-1.702 6.896 1.519 10.117 3.22 3.221 6.914 4.745 10.12 1.535a1.601 1.601 0 0 0 0-2.456Z"/>
                            </svg>
                            <!-- Start -->
                        </button>
                        <button type="button" id="leave-video-call" title="Leave call" style="display:none" class="inline-flex items-center rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-red-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                            <svg class="w-6 h-6 text-white dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.427 14.768 17.2 13.542a1.733 1.733 0 0 0-2.45 0l-.613.613a1.732 1.732 0 0 1-2.45 0l-1.838-1.84a1.735 1.735 0 0 1 0-2.452l.612-.613a1.735 1.735 0 0 0 0-2.452L9.237 5.572a1.6 1.6 0 0 0-2.45 0c-3.223 3.2-1.702 6.896 1.519 10.117 3.22 3.221 6.914 4.745 10.12 1.535a1.601 1.601 0 0 0 0-2.456Z"/>
                            </svg>
                            <!-- Leave -->
                        </button>
                        <button type="button" id="mute-video-call" title="Mute" class="inline-flex items-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-[#0169FD] shadow-xs hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                            <svg class="w-6 h-6 text-blue-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                            <path fill="currentColor" d="M19.97 9.012a1 1 0 1 0-2 0h2Zm-1 2.988 1 .001V12h-1Zm-8.962 4.98-.001 1h.001v-1Zm-3.52-1.46.708-.708-.707.707ZM5.029 12h-1v.001l1-.001Zm3.984 7.963a1 1 0 1 0 0 2v-2Zm5.975 2a1 1 0 0 0 0-2v2ZM7.017 8.017a1 1 0 1 0 2 0h-2Zm6.641 4.862a1 1 0 1 0 .667 1.886l-.667-1.886Zm-7.63-2.87a1 1 0 1 0-2 0h2Zm9.953 5.435a1 1 0 1 0 1 1.731l-1-1.731ZM12 16.979h1a1 1 0 0 0-1-1v1ZM5.736 4.322a1 1 0 0 0-1.414 1.414l1.414-1.414Zm12.528 15.356a1 1 0 0 0 1.414-1.414l-1.414 1.414ZM17.97 9.012V12h2V9.012h-2Zm0 2.987a3.985 3.985 0 0 1-1.168 2.813l1.415 1.414a5.985 5.985 0 0 0 1.753-4.225l-2-.002Zm-7.962 3.98a3.985 3.985 0 0 1-2.813-1.167l-1.414 1.414a5.985 5.985 0 0 0 4.225 1.753l.002-2Zm-2.813-1.167a3.985 3.985 0 0 1-1.167-2.813l-2 .002a5.985 5.985 0 0 0 1.753 4.225l1.414-1.414Zm3.808-10.775h1.992v-2h-1.992v2Zm1.992 0c1.097 0 1.987.89 1.987 1.988h2a3.988 3.988 0 0 0-3.987-3.988v2Zm1.987 1.988v4.98h2v-4.98h-2Zm-5.967 0c0-1.098.89-1.988 1.988-1.988v-2a3.988 3.988 0 0 0-3.988 3.988h2Zm-.004 15.938H12v-2H9.012v2Zm2.988 0h2.987v-2H12v2ZM9.016 8.017V6.025h-2v1.992h2Zm5.967 2.987a1.99 1.99 0 0 1-1.325 1.875l.667 1.886a3.989 3.989 0 0 0 2.658-3.76h-2ZM6.03 12v-1.992h-2V12h2Zm10.774 2.812a3.92 3.92 0 0 1-.823.632l1.002 1.731a5.982 5.982 0 0 0 1.236-.949l-1.415-1.414ZM4.322 5.736l13.942 13.942 1.414-1.414L5.736 4.322 4.322 5.736ZM12 15.98h-1.992v2H12v-2Zm-1 1v3.984h2V16.98h-2Z"/>
                            </svg>
                            <!-- Mute -->
                        </button>
                        <button type="button" id="unmute-video-call" title="Unmute" style="display:none" class="inline-flex items-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-[#0169FD] shadow-xs hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                            <svg class="w-6 h-6 text-blue-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9v3a5.006 5.006 0 0 1-5 5h-4a5.006 5.006 0 0 1-5-5V9m7 9v3m-3 0h6M11 3h2a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3h-2a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Z"/>
                            </svg>
                            <!-- Unmute -->
                        </button>
                        <button type="button" id="cancel-video-call" title="Cancel call" class="inline-flex items-center rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-red-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                            <svg class="w-6 h-6 text-white dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18 17.94 6M18 18 6.06 6"/>
                            </svg>
                            <!-- Cancel -->
                        </button>
                    </div>
                </div>
            </div>

            <!-- Voice call area -->
            <div class="editor-external-wrapper voice-call-area" style="display:none; position: fixed; inset: 0px; transform: scale(1.04677, 1.04677);background-color: rgb(0, 106, 255);">
                <div active_block_type="board" class="editor-board editor shadow-lg" id="editor-wrapper-voice" data-custom-width="360" data-custom-height="620" style="background-color: rgb(0, 106, 255);"></div>
                <div class="joined-channel-mic" style="margin: 10px 20px; display:none">
                    <img style="width: inherit; height: inherit; object-fit: cover; pointer-events: none;" src="/templates/media/audio_wave.gif">
                </div>
                <div class="editor_target_element_container">
                    <div class="flex gap-2" style="z-index: 99999999999999999999;position: absolute;bottom: 30px;justify-content: center;text-align: center;background: #000000b3;padding: 5px;border-radius: 3px;">
                        <button type="button" id="join-voice-call" title="Start call" class="inline-flex items-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-[#0169FD] shadow-xs hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                            <svg class="w-6 h-6 text-blue-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.427 14.768 17.2 13.542a1.733 1.733 0 0 0-2.45 0l-.613.613a1.732 1.732 0 0 1-2.45 0l-1.838-1.84a1.735 1.735 0 0 1 0-2.452l.612-.613a1.735 1.735 0 0 0 0-2.452L9.237 5.572a1.6 1.6 0 0 0-2.45 0c-3.223 3.2-1.702 6.896 1.519 10.117 3.22 3.221 6.914 4.745 10.12 1.535a1.601 1.601 0 0 0 0-2.456Z"/>
                            </svg>
                            <!-- Start -->
                        </button>
                        <button type="button" id="leave-voice-call" title="Leave call" style="display:none" class="inline-flex items-center rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-red-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                            <svg class="w-6 h-6 text-white dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.427 14.768 17.2 13.542a1.733 1.733 0 0 0-2.45 0l-.613.613a1.732 1.732 0 0 1-2.45 0l-1.838-1.84a1.735 1.735 0 0 1 0-2.452l.612-.613a1.735 1.735 0 0 0 0-2.452L9.237 5.572a1.6 1.6 0 0 0-2.45 0c-3.223 3.2-1.702 6.896 1.519 10.117 3.22 3.221 6.914 4.745 10.12 1.535a1.601 1.601 0 0 0 0-2.456Z"/>
                            </svg>
                            <!-- Leave -->
                        </button>
                        <button type="button" id="mute-voice-call" title="Mute" class="inline-flex items-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-[#0169FD] shadow-xs hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                            <svg class="w-6 h-6 text-blue-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                            <path fill="currentColor" d="M19.97 9.012a1 1 0 1 0-2 0h2Zm-1 2.988 1 .001V12h-1Zm-8.962 4.98-.001 1h.001v-1Zm-3.52-1.46.708-.708-.707.707ZM5.029 12h-1v.001l1-.001Zm3.984 7.963a1 1 0 1 0 0 2v-2Zm5.975 2a1 1 0 0 0 0-2v2ZM7.017 8.017a1 1 0 1 0 2 0h-2Zm6.641 4.862a1 1 0 1 0 .667 1.886l-.667-1.886Zm-7.63-2.87a1 1 0 1 0-2 0h2Zm9.953 5.435a1 1 0 1 0 1 1.731l-1-1.731ZM12 16.979h1a1 1 0 0 0-1-1v1ZM5.736 4.322a1 1 0 0 0-1.414 1.414l1.414-1.414Zm12.528 15.356a1 1 0 0 0 1.414-1.414l-1.414 1.414ZM17.97 9.012V12h2V9.012h-2Zm0 2.987a3.985 3.985 0 0 1-1.168 2.813l1.415 1.414a5.985 5.985 0 0 0 1.753-4.225l-2-.002Zm-7.962 3.98a3.985 3.985 0 0 1-2.813-1.167l-1.414 1.414a5.985 5.985 0 0 0 4.225 1.753l.002-2Zm-2.813-1.167a3.985 3.985 0 0 1-1.167-2.813l-2 .002a5.985 5.985 0 0 0 1.753 4.225l1.414-1.414Zm3.808-10.775h1.992v-2h-1.992v2Zm1.992 0c1.097 0 1.987.89 1.987 1.988h2a3.988 3.988 0 0 0-3.987-3.988v2Zm1.987 1.988v4.98h2v-4.98h-2Zm-5.967 0c0-1.098.89-1.988 1.988-1.988v-2a3.988 3.988 0 0 0-3.988 3.988h2Zm-.004 15.938H12v-2H9.012v2Zm2.988 0h2.987v-2H12v2ZM9.016 8.017V6.025h-2v1.992h2Zm5.967 2.987a1.99 1.99 0 0 1-1.325 1.875l.667 1.886a3.989 3.989 0 0 0 2.658-3.76h-2ZM6.03 12v-1.992h-2V12h2Zm10.774 2.812a3.92 3.92 0 0 1-.823.632l1.002 1.731a5.982 5.982 0 0 0 1.236-.949l-1.415-1.414ZM4.322 5.736l13.942 13.942 1.414-1.414L5.736 4.322 4.322 5.736ZM12 15.98h-1.992v2H12v-2Zm-1 1v3.984h2V16.98h-2Z"/>
                            </svg>
                            <!-- Mute -->
                        </button>
                        <button type="button" id="unmute-voice-call" title="Unmute" style="display:none" class="inline-flex items-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-[#0169FD] shadow-xs hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                            <svg class="w-6 h-6 text-blue-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9v3a5.006 5.006 0 0 1-5 5h-4a5.006 5.006 0 0 1-5-5V9m7 9v3m-3 0h6M11 3h2a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3h-2a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Z"/>
                            </svg>
                            <!-- Unmute -->
                        </button>
                        <button type="button" id="cancel-voice-call" title="Cancel call" class="inline-flex items-center rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-red-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                            <svg class="w-6 h-6 text-white dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18 17.94 6M18 18 6.06 6"/>
                            </svg>
                            <!-- Cancel -->
                        </button>
                    </div>
                </div>
            </div>

            <!-- Live Chat area -->
            <div class="editor-external-wrapper live-chat-area" style="display:none; position: fixed; inset: 0px; transform: scale(1.04677, 1.04677);background-color: rgb(0, 106, 255);">
                <div active_block_type="board" class="editor-board editor shadow-lg" id="editor-wrapper-voice" data-custom-width="360" data-custom-height="620" style="background-color: rgb(0, 106, 255);"></div>
                <div style="margin: 10px 20px;" class="w-full">
                    <ul class="space-y-5" id="chat-container" style="height: 460px; padding-bottom: 15px;"></ul>
                </div>
                <div class="absolute bottom-8 w-full">
                    <div class="flex mx-4">
                        <input type="text" class="msg-input peer py-3 px-4 pr-12 block w-full bg-gray-200 border-transparent rounded-l-lg text-sm focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-neutral-700 dark:border-transparent dark:text-neutral-400 dark:placeholder-neutral-500 dark:focus:ring-neutral-600" placeholder="Enter your message">
                        <button type="button" data-channel="" class="liveChat-send-message peer  inset-y-0 right-0 flex items-center justify-center bg-indigo-600 hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50 text-white font-semibold py-2 px-3 rounded-r-lg shadow-md">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-send-fill" viewBox="0 0 16 16">
                                <path d="M15.964.686a.5.5 0 0 0-.65-.65L.767 5.855H.766l-.452.18a.5.5 0 0 0-.082.887l.41.26.001.002 4.995 3.178 3.178 4.995.002.002.26.41a.5.5 0 0 0 .886-.083zm-1.833 1.89L6.637 10.07l-.215-.338a.5.5 0 0 0-.154-.154l-.338-.215 7.494-7.494 1.178-.471z"/>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- feedbackVideoRecord Modal -->
    <div class="modal fade" id="feedbackVideoRecordModal" tabindex="-1" aria-labelledby="feedbackVideoRecordModalLabel" aria-hidden="true">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-body">
                    <video controls muted class="h-96"></video>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn text-white start-recording-video" style="background: #0169FD">
                        Start Rcording
                    </button>
                    <button type="button" class="btn btn-secondary stop-video">Stop</button>
                    <button type="button" class="btn text-white save-video" style="background: #0169FD">Send</button>
                </div>
            </div>
        </div>
    </div>

    <!-- feedbackAudioRecord Modal -->
    <div class="modal fade" id="feedbackAudioRecordModal" tabindex="-1" aria-labelledby="feedbackAudioRecordModalLabel" aria-hidden="true">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-body">
                    <audio controls="" autoplay="" muted></audio>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn text-white start-recording-audio" style="background: #0169FD">
                        Start Rcording
                    </button>
                    <button type="button" class="btn btn-secondary stop-audio">Stop</button>
                    <button type="button" class="btn text-white save-audio" style="background: #0169FD">Send</button>
                </div>
            </div>
        </div>
    </div>

    <!-- feedbackTextRecord Modal -->
    <div class="modal fade" id="feedbackTextRecordModal" tabindex="-1" aria-labelledby="feedbackTextRecordModalLabel" aria-hidden="true">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-body">
                    <div class="mt-2">
                        <textarea name="feedback-text" id="feedback-text" rows="14" class="feedback-text block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"></textarea>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn text-white save-text" style="background: #0169FD">Send</button>
                </div>
            </div>
        </div>
    </div>

    <!-- liveSMSModal -->
    <div class="modal fade" id="liveSMSModal" tabindex="-1" aria-labelledby="liveSMSModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    Let's know who you are so we can communicate with you later.
                </div>
                <div class="modal-body">
                    <div class="mt-2">
                        <span class="text-red-500 text-xs liveSMS-general-error" style="display:none"></span>
                    </div>
                    <div class="mt-2">
                        <input type="text" name="liveSMS-fullname" id="liveSMS-fullname" autocomplete="full-name" class="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" placeholder="Full name" required>
                        <span class="text-red-500 text-xs liveSMS-name-error" style="display:none">Field is required</span>
                    </div>
                    <div class="mt-2">
                        <input type="text" name="liveSMS-phone" id="liveSMS-phone" autocomplete="liveSMS-phone" class="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" placeholder="Phone number" required>
                        <span class="text-red-500 text-xs hidden liveSMS-phone-error">Field is required</span>
                    </div>
                    <div class="mt-2">
                        <input id="liveSMS-email" name="liveSMS-email" type="email" autocomplete="email" class="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" placeholder="Email address" required>
                        <span class="text-red-500 text-xs hidden liveSMS-email-error">Field is required</span>
                    </div>
                    <div class="mt-2">
                        <textarea name="liveSMS-text" id="liveSMS-text" rows="6" class="liveSMS-text block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" placeholder="Message" required></textarea>
                        <span class="text-red-500 text-xs hidden liveSMS-text-error">Field is required</span>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn text-white save-text w-full sendSMS" style="background: #0169FD">Send</button>
                </div>
            </div>
        </div>
    </div>

    <!-- livePhoneCall Modal -->
    <div class="modal fade" id="livePhoneCallModal" tabindex="-1" aria-labelledby="livePhoneCallModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    Enter your details to start conversation with us in just a few seconds.
                </div>
                <div class="modal-body">
                    <div class="mt-2">
                        <span class="text-red-500 text-xs livePhoneCall-general-error" style="display:none"></span>
                    </div>
                    <div class="mt-2">
                        <input type="text" name="livePhoneCall-fullname" id="livePhoneCall-fullname" autocomplete="full-name" class="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" placeholder="Full name" required>
                        <span class="text-red-500 text-xs livePhoneCall-name-error" style="display:none">Field is required</span>
                    </div>
                    <div class="mt-2">
                        <input id="livePhoneCall-email" name="livePhoneCall-email" type="email" autocomplete="email" class="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" placeholder="Email address" required>
                        <span class="text-red-500 text-xs hidden livePhoneCall-email-error">Field is required</span>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn text-white save-text w-full savePhoneCallDetails" style="background: #0169FD">Save my details</button>
                </div>
            </div>
        </div>
    </div>

    <!-- liveChatModal -->
    <div class="modal fade" id="liveChatModal" tabindex="-1" aria-labelledby="liveChatModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    Enter your details to start chat
                </div>
                <div class="modal-body">
                <div class="mt-2">
                        <span class="text-red-500 text-xs liveChat-general-error" style="display:none"></span>
                    </div>
                    <div class="mt-2">
                        <input type="text" name="liveChat-fullname" id="liveChat-fullname" autocomplete="full-name" class="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" placeholder="Name" required>
                        <span class="text-red-500 text-xs liveChat-name-error" style="display:none">Field is required</span>
                    </div>
                    <div class="mt-2">
                        <input id="liveChat-email" name="liveChat-email" type="email" autocomplete="email" class="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" placeholder="Email address" required>
                        <span class="text-red-500 text-xs hidden liveChat-email-error">Field is required</span>
                    </div>
                    <div class="mt-2">
                        <textarea name="liveChat-text" id="liveChat-text" rows="6" class="liveChat-text block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" placeholder="Message" required></textarea>
                        <span class="text-red-500 text-xs hidden liveChat-text-error">Field is required</span>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn text-white save-text w-full sendChatUserInfo" style="background: #0169FD">Send</button>
                </div>
            </div>
        </div>
    </div>

<script>
    $(function(){
        $('body').css({'background-color': $('.editor').css('background-color')})
        $('.card_block_cover').css({'pointer-events': ''})

        $('#clickable_area').on('click', function(){
            $.ajax({
                method: 'post',
                url: "/api/flow-stat/store?statType=clicks&flow={{$flow->flow_hash}}",
                success: function(res){},
                error: function(err){
                    console.log(err)
                }
            })
        })

        $(document).on("click","#presenter_video, .presenter_video_player_btn", 
            function (e) {
                let video_tag = $("#presenter_video")[0];
                if (video_tag.paused) {
                    video_tag.play();
                    $(".presenter_video_player_btn").hide();
                } else {
                    video_tag.pause();
                    $(".presenter_video_player_btn").show();
                }
            }
        );

        // ENGAGE RATING
        $(document)
            .on("mouseover", ".rating_star", function (e) {
                $(".rating_star").find("svg").css("fill", "");
                
                let rating_index = $(this).index();
                for (let i = 0; i <= rating_index; i++) {
                    $(".rating_star:eq(" + i + ")")
                        .find("svg")
                        .css("fill", "#FFCC36");
                }
            })
            .on("mouseout", function () {
                $(".rating_star").find("svg").css("fill", "");

                if ($(".rating_selected").length > 0) {
                    let rating_index = Number($(".rating_grid").attr("value")) - 1;

                    for (let i = 0; i <= rating_index; i++) {
                        $(".rating_star:eq(" + i + ")")
                        .find("svg")
                        .css("fill", $(".engage_data_submit").css("background-color"));
                    }
                }
            });

        $(document).on("click", ".rating_star", function (e) {
            $(".rating_star").removeClass("rating_selected");
            $(".rating_star").find("svg").css("fill", "");

            let rating_index = $(this).index();

            $(this).addClass("rating_selected");
            $(".rating_grid").attr("value", rating_index + 1);
            
            for (let i = 0; i <= rating_index; i++) {
                $(".rating_star:eq(" + i + ")")
                .find("svg")
                .css("fill", $(".engage_data_submit").css("background-color"));
            }
        });

        // ENGAGE SURVEY ANSWER PICKER
        $(document).on("click touch touchstart", ".answer_single", function () {
            $(".answer_badge").css("background", "");
            $(".survey_answer_grid").attr("value", $(this).find(".answer_text").text().toLowerCase());
            $(this)
                .find(".answer_badge")
                .css("background", $(".engage_data_submit").css("background-color"));
        });


        $('.engage_data_submit').click(function(){
            let payload = {
                active_block_type: $('.card_block_cover').parent().attr('active_block_type'),
                blocks_is: $('.card_block_cover').parent().attr('blocks_is'),
                title: $('.card_block_title').text(),
                name: '',
                email: '',
                phone: '',
                message: '',
                validation: false,
                redirectLink: $('.redirect_link_after_submit').val()
            }

            $('.card_block_form')
                .find('input')
                .each(function(idx, inp){
                    if(inp.getAttribute('data_name') == 'name'){
                        payload.name = inp.value
                    }
                    if(inp.getAttribute('data_name') == 'email'){
                        payload.email = inp.value
                    }
                    if(inp.getAttribute('data_name') == 'phone'){
                        payload.phone = inp.value
                    }
                    if(!inp.value && inp.style.display != 'none') payload.validation = false;
                    else payload.validation = true;
                })

            $('.card_block_form')
                .find('textarea')
                .each(function(idx, inp){
                    if(['note','message','answer','review'].includes(inp.getAttribute('data_name'))){
                        payload.message = inp.value
                    }
                    if(!inp.value && inp.style.display != 'none') payload.validation = false;
                    else payload.validation = true;
                })

            if(payload.active_block_type == 'survey'){
                payload.choice = 'Selected choice: ' + $(".survey_answer_grid").attr("value")
                payload.message += payload.message ? '. ' + payload.choice : payload.choice
            }else if(payload.active_block_type == 'rating'){
                payload.star = 'Rated ' + $(".rating_grid").attr("value") +' star(s).'
                payload.message += payload.message ? '. ' + payload.star : payload.star
            }

            if(!payload.validation) {
                $('.notify-error .notify-error-msg').text('All fields are required.')
                $('.notify-error-msg').show()
                setTimeout(() => {
                    $('.notify-error').text('')
                    $('.notify-error-msg').hide()
                }, 2000);
                return;
            }

            $.ajax({
                method: 'post',
                url: "/api/engage/{{$flow->flow_hash}}/store",
                data: payload,
                success: function(res){
                    $('.card_block_form')
                        .find('input')
                        .each(function(idx, inp){
                            if(inp.getAttribute('data_name') == 'name')
                                inp.value = ''
                            else if(inp.getAttribute('data_name') == 'email')
                                inp.value = ''
                            else if(inp.getAttribute('data_name') == 'phone')
                                inp.value = ''
                    })

                    $('.card_block_form')
                        .find('textarea')
                        .each(function(idx, inp){
                                if(['note','message','answer','review'].includes(inp.getAttribute('data_name')))
                                inp.value = ''
                    })

                    if(payload.active_block_type == 'rating'){
                        $(".rating_star").removeClass("rating_selected");
                        $(".rating_star").find("svg").css("fill", "");
                    }

                    if(payload.redirectLink){
                        window.location.href = payload.redirectLink
                    }

                    $('.notify-success .notify-success-msg').text('Sent successfully.')
                    $('.notify-success-msg').show()
                    setTimeout(() => {
                        $('.notify-success').text('')
                        $('.notify-success-msg').hide()
                    }, 2000);
                },
                error: function(err){
                    console.log(err)
                }
            })
        })

        let model = {
            player: null,
            retake: 0,
            isSaveDisabled: true,
            isStartRecording: false,
            isRetakeDisabled: true,
            submitText: 'Send',
            videoURL: null
        }

        let videojsOptions = {
            // video.js options
            controls: true,
            bigPlayButton: false,
            fluid: false,
            width: 320,
            height: 240,
            controlBar: {
                deviceButton: false,
                recordToggle: true,
                pipToggle: false
            },
            plugins: {
                // videojs-record plugin options
                record: {
                    audio: false,
                    video: true,
                    maxLength: 10,
                    debug: true
                }
            }
        };

        //handle older browsers that might implement getUserMedia in some way
        if (navigator.mediaDevices === undefined) {
            navigator.mediaDevices = {};
            navigator.mediaDevices.getUserMedia = function(constraintObj) {
                let getUserMedia = navigator.webkitGetUserMedia || navigator.mozGetUserMedia;
                if (!getUserMedia) {
                    return Promise.reject(new Error('getUserMedia is not implemented in this browser'));
                }
                return new Promise(function(resolve, reject) {
                    getUserMedia.call(navigator, constraintObj, resolve, reject);
                });
            }
        }else{
            navigator.mediaDevices.enumerateDevices()
                .then(devices => {
                    devices.forEach(device=>{
                        console.log(device.kind.toUpperCase(), device.label);
                        //, device.deviceId
                    })
                })
                .catch(err=>{
                    console.log(err.name, err.message);
                })
        }

        $('.social_media_handle').click(function(){
            let title = $(this).attr('title');

            switch ($(this).attr('data_name')) {
                case 'video':
                    if(title == 'Send video feedback'){
                        feedbackVideoRecord()
                        $('.save-video').attr('disabled', true)
                    }else if(title == 'Make video call'){
                        $('#clickable_area').hide()
                        $('.video-call-area').show()
                        $('#local_video').show()
                    }
                    break;
                case 'audio':
                    if(title == 'Send audio feedback'){
                        feedbackAudioRecord()
                        $('.save-audio').attr('disabled', true)
                    }else if(title == 'Make audio call'){
                        $('#clickable_area').hide()
                        $('.voice-call-area').show()
                    }
                    break;
                case 'text':
                    if(title == 'Send text feedback')
                        sendFeedbackText()
                    break;
                case 'sms':
                    if(title == 'Send instant SMS')
                        openLiveSMS()
                    break;
                case 'phone_call':
                    if(title == 'Make phone call')
                        openLivePhoneCall()
                    break;
                case 'live_chat':
                    if(title == 'Start live chat')
                        $('#liveChatModal').modal('show');
                    break;
                case 'whatsapp':
                    $(this).find('input').each(function(){
                        if($(this).attr('data_name') == 'whatsapp_recipient'){
                            if($(this).val())
                                window.open('https://wa.me/'+$(this).val(), '_blank').focus();
                        }
                    })
                    break;
                case 'telegram':
                    $(this).find('input').each(function(){
                        if($(this).attr('data_name') == 'telegram_recipient'){
                            if($(this).val())
                                window.open($(this).val(), '_blank').focus();
                        }
                    })
                    break;
            }
        })

        function feedbackVideoRecord(){
            $('#feedbackVideoRecordModal').modal('show');
        }
        $('.start-recording-video').click(function(){
            $(this).attr('disabled', true)
            $('.save-video').attr('disabled', true)

            navigator.mediaDevices.getUserMedia({audio: true, video: {facingMode: "user"}})
                .then(function(mediaStreamObj){
                    //connect the media stream to the first video element
                    let video = document.querySelector('video');
                    video.currentTime = 0;

                    if ("srcObject" in video) {
                        video.srcObject = mediaStreamObj;
                    } else {
                        //old version
                        video.src = window.URL.createObjectURL(mediaStreamObj);
                    }
                    
                    video.onloadedmetadata = function(ev) {
                        //show in the video element what is being captured by the webcam
                        video.play();
                    };

                    //add listeners for saving video/audio
                    // let start = document.querySelector('.start-recording-video');
                    let stop = document.querySelector('.stop-video');
                    // let vidSave = document.getElementById('vid2');
                    let mediaRecorder = new MediaRecorder(mediaStreamObj);
                    let chunks = [];

                    mediaRecorder.start(1000);
                    console.log(mediaRecorder.state);

                    stop.addEventListener('click', (ev) => {
                        mediaRecorder.stop();
                        video.currentTime = 0;
                        video.pause();
                        video.srcObject.getTracks()[0].stop() // off camera 
                        console.log(mediaRecorder.state);
                    });
                    mediaRecorder.ondataavailable = function(ev) {
                        chunks.push(ev.data);
                    }
                    mediaRecorder.onstop = async (ev) => {
                        let blob = new Blob(chunks, { 'type' : 'video/mp4' });
                        chunks = [];
                        let videoURL = window.URL.createObjectURL(blob);
                        // vidSave.src = videoURL;
                        // console.log(videoURL);

                        const d = new Date();
                        model.videoURL = blob
                        URL.revokeObjectURL(videoURL)

                        $('.start-recording-video').attr('disabled', false)
                        $('.save-video').attr('disabled', false)
                    }
                })
                .catch(function(err) { 
                    console.log(err.name, err.message); 
                });
        })

        $('.save-video').click(function(){
            let saveBtn = $(this)
            saveBtn.attr('disabled', true).text('Sending...')

            const formData = new FormData()
            formData.append('file', model.videoURL)
            formData.append('feedbackType', 'video')
            formData.append('title', $('.card_block_title').text())
            formData.append('active_block_type', $('.card_block_cover').parent().attr('active_block_type'))
            formData.append('blocks_is', $('.card_block_cover').parent().attr('blocks_is'))

            $.ajax({
                method: 'POST',
                url: "/api/feedback/{{$flow->flow_hash}}/store",
                data: formData,
                dataType: "json",
                contentType: "multipart/form-data",
                processData: false,
                contentType: false,
                success: function(res){
                    saveBtn.attr('disabled', false).text('Sent..')
                    setTimeout(() => {
                        saveBtn.text('Send')
                    }, 2000);
                },
                error: function(err){
                    saveBtn.attr('disabled', false).text('Send')
                    console.log(err)
                }
            })
        })

        function feedbackAudioRecord(){
            $('#feedbackAudioRecordModal').modal('show');
        }
        $('.start-recording-audio').click(function(){
            $(this).attr('disabled', true)
            $('.save-audio').attr('disabled', true)

            navigator.mediaDevices.getUserMedia({audio: true, video: false})
                .then(function(mediaStreamObj){
                    //connect the media stream to the first video element
                    let audio = document.querySelector('audio');
                    audio.currentTime = 0;

                    if ("srcObject" in audio) {
                        audio.srcObject = mediaStreamObj;
                    } else {
                        //old version
                        audio.src = window.URL.createObjectURL(mediaStreamObj);
                    }
                    
                    audio.onloadedmetadata = function(ev) {
                        //show in the audio element what is being captured by the webcam
                        audio.play();
                    };

                    //add listeners for saving video/audio
                    // let start = document.querySelector('.start-recording-audio');
                    let stop = document.querySelector('.stop-audio');
                    // let vidSave = document.getElementById('vid2');
                    let mediaRecorder = new MediaRecorder(mediaStreamObj);
                    let chunks = [];

                    mediaRecorder.start(1000);
                    console.log(mediaRecorder.state);

                    stop.addEventListener('click', (ev) => {
                        mediaRecorder.stop();
                        audio.currentTime = 0;
                        audio.pause();
                        audio.srcObject.getTracks()[0].stop() // off camera 
                        console.log(mediaRecorder.state);
                    });
                    mediaRecorder.ondataavailable = function(ev) {
                        chunks.push(ev.data);
                    }
                    mediaRecorder.onstop = async (ev) => {
                        let blob = new Blob(chunks, { 'type' : 'audio/mpeg' });
                        chunks = [];
                        let audioURL = window.URL.createObjectURL(blob);
                        // vidSave.src = videoURL;
                        // console.log(videoURL);

                        const d = new Date();
                        model.videoURL = blob
                        URL.revokeObjectURL(audioURL)

                        $('.start-recording-audio').attr('disabled', false)
                        $('.save-audio').attr('disabled', false)
                    }
                })
                .catch(function(err) { 
                    console.log(err.name, err.message); 
                });
        })

        $('.save-audio').click(function(){
            let saveBtn = $(this)
            saveBtn.attr('disabled', true).text('Sending...')

            const formData = new FormData()
            formData.append('file', model.videoURL)
            formData.append('feedbackType', 'audio')
            formData.append('title', $('.card_block_title').text())
            formData.append('active_block_type', $('.card_block_cover').parent().attr('active_block_type'))
            formData.append('blocks_is', $('.card_block_cover').parent().attr('blocks_is'))

            $.ajax({
                method: 'POST',
                url: "/api/feedback/{{$flow->flow_hash}}/store",
                data: formData,
                dataType: "json",
                contentType: "multipart/form-data",
                processData: false,
                contentType: false,
                success: function(res){
                    saveBtn.attr('disabled', false).text('Sent..')
                    setTimeout(() => {
                        saveBtn.text('Send')
                    }, 2000);
                },
                error: function(err){
                    saveBtn.attr('disabled', false).text('Send')
                    console.log(err)
                }
            })
        })

        function sendFeedbackText(){
            $('#feedbackTextRecordModal').modal('show');
        }
        $('.save-text').click(function(){
            let payload = {
                active_block_type: $('.card_block_cover').parent().attr('active_block_type'),
                blocks_is: $('.card_block_cover').parent().attr('blocks_is'),
                title: $('.card_block_title').text(),
                feedbackType: 'text',
                message: $('#feedback-text').val()
            }

            if(!payload.message) return;

            let saveBtn = $(this)
            saveBtn.attr('disabled', true).text('Sending...')

            $.ajax({
                method: 'POST',
                url: "/api/feedback/{{$flow->flow_hash}}/store",
                data: payload,
                success: function(res){
                    $('#feedback-text').val('')
                    saveBtn.attr('disabled', false).text('Sent..')
                    setTimeout(() => {
                        saveBtn.text('Send')
                    }, 2000);
                },
                error: function(err){
                    saveBtn.attr('disabled', false).text('Send')
                    console.log(err)
                }
            })
        })

        function openLiveSMS(){
            $('#liveSMSModal').modal('show');
        }
        $('.sendSMS').click(function(){
            let sendBtn = $(this);
            let payload = {
                fullname: $('#liveSMS-fullname').val(),
                phone: $('#liveSMS-phone').val(),
                email: $('#liveSMS-email').val(),
                message: $('#liveSMS-text').val(),
                recipientNumber: $('.social_media_handle:last-child input').val(),
                active_block_type: $('.card_block_cover').parent().attr('active_block_type'),
                blocks_is: $('.card_block_cover').parent().attr('blocks_is'),
                title: $('.card_block_title').text(),
            }
            let isValidated = false
            $('.liveSMS-general-error').hide().text('')
            
            // Validate fields
            if(!payload.fullname){
                $('.liveSMS-name-error').show().text('Field is required')
                isValidated = false
            }
            if(!payload.phone){
                $('.liveSMS-phone-error').show().text('Field is required')
                isValidated = false
            }
            if(!payload.email){
                $('.liveSMS-email-error').show().text('Field is required')
                isValidated = false
            }
            if(!payload.message){
                $('.liveSMS-text-error').show().text('Field is required')
                isValidated = false
            }else{
                $('.liveSMS-name-error').hide()
                $('.liveSMS-phone-error').hide()
                $('.liveSMS-email-error').hide()
                $('.liveSMS-text-error').hide()
                isValidated = true
            }
            if(!isValidated) return;
            sendBtn.attr('disabled', true).text('Sending...')

            $.ajax({
                method: 'POST',
                url: "/api/sms/{{$flow->flow_hash}}/send",
                data: payload,
                success: function(res){
                    sendBtn.attr('disabled', false).text(res.message)
                    $('#liveSMS-fullname').val('')
                    $('#liveSMS-phone').val('')
                    $('#liveSMS-email').val('')
                    $('#liveSMS-text').val('')
                    
                    setTimeout(() => {
                        sendBtn.text('Send')
                    }, 2000);
                },
                error: function(err){
                    sendBtn.attr('disabled', false)
                    $('.liveSMS-general-error').show().text(err.responseJSON.message)
                    // console.log(err.responseJSON.message)
                }
            })
        })

        function openLivePhoneCall(){
            $('#livePhoneCallModal').modal('show');

            const Device = Twilio.Device;
        }
        $('.savePhoneCallDetails').click(function(){
            let sendBtn = $(this);
            let payload = {
                fullname: $('#livePhoneCall-fullname').val(),
                email: $('#livePhoneCall-email').val(),
                recipientNumber: $('.social_media_handle:last-child input').val(),
                active_block_type: $('.card_block_cover').parent().attr('active_block_type'),
                blocks_is: $('.card_block_cover').parent().attr('blocks_is'),
                title: $('.card_block_title').text(),
            }
            let isValidated = false
            $('.livePhoneCall-general-error').hide().text('')

            // Validate fields
            if(!payload.fullname){
                $('.livePhoneCall-name-error').show().text('Field is required')
                isValidated = false
            }
            if(!payload.email){
                $('.livePhoneCall-email-error').show().text('Field is required')
                isValidated = false
            }
            if(payload.fullname && payload.email){
                $('.livePhoneCall-name-error').hide()
                $('.livePhoneCall-email-error').hide()
                isValidated = true
            }

            if(!isValidated) return;
            sendBtn.attr('disabled', true).text('Saving...')

            $.ajax({
                method: 'POST',
                url: "/api/phone-call/{{$flow->flow_hash}}/send",
                data: payload,
                success: function(res){
                    sendBtn.attr('disabled', false).text(res.message)
                    $('#livePhoneCall-fullname').val('')
                    $('#livePhoneCall-email').val('')

                    setTimeout(() => {
                        sendBtn.text('Save my details')
                    }, 3000);
                },
                error: function(err){
                    sendBtn.attr('disabled', false)
                    $('.livePhoneCall-general-error').show().text(err.responseJSON.message)
                    // console.log(err.responseJSON.message)
                }
            })
        })

        function initVideoPlayer(){
            model.player = videojs('myVideo', videojsOptions, function onPlayerReady() {
                const msg = 'Using video.js ' + videojs.VERSION +
                    ' with videojs-record ' + videojs.getPluginVersion('record');
                videojs.log(msg);
                console.log("videojs-record is ready!");
            });

            // error handling
            model.player.on('deviceError', () => {
                console.log('device error:', model.player.deviceErrorCode);
            });
            model.player.on('error', (element, error) => {
                console.error(error);
            });
            // user clicked the record button and started recording
            model.player.on('startRecord', () => {
                console.log('started recording!');
            });
            // user completed recording and stream is available
            model.player.on('finishRecord', () => {
                model.isSaveDisabled = false;
                if(model.retake == 0) {
                    model.isRetakeDisabled = false;
                    $('.retake-video').attr('disabled', model.isRetakeDisabled)
                }
                // the blob object contains the recorded data that
                // can be downloaded by the user, stored on server etc.
                console.log('finished recording: ', model.player.recordedData);
            });
        }
        // initVideoPlayer();

        function _randomString(len){
            let result = "";
            let characters = "0123456789";
            let charactersLength = characters.length;

            for (let i = 0; i < len; i++) {
                result += characters.charAt(Math.floor(Math.random() * charactersLength));
            }
            return result;
        }

        //-------------------------------------------------------------------------------------
        // VIDEO CALL BY AGORA
        let rtc = {
            localAudioTrack: null,
            localVideoTrack: null,
            client: null,
        };

        let options = {
            appId: null, // user app ID 
            channel: $('.social_media_handle:first-child input').val() || null, // Channel name
            token: null, // Temp token
            uid: _randomString(6), // User ID,
        };

        // Initialize the AgoraRTC client
        function initializeClient() {
            // Generate token from BE
            if(options.channel){
                $.ajax({
                    method: 'POST',
                    url: "/api/agora/generate-token/{{$flow->flow_hash}}",
                    data: options,
                    success: function(res){
                        options.token = res.data.token
                        options.appId = res.data.appId

                        rtc.client = AgoraRTC.createClient({ mode: "rtc", codec: "vp8" });
                        setupEventListeners();
                    },
                    error: function(err){
                        console.log(err)
                    }
                })
            }
        }

        // Handle remote user events
        function setupEventListeners() {
            rtc.client.on("user-published", async (user, mediaType) => {
                await rtc.client.subscribe(user, mediaType);
                console.log("subscribe success");
                console.log(`Active users: ${rtc.client._users.length}`)
                $('#remote_video').text('').css('padding-top','0px')

                // Ensure call is one-on-one
                if (rtc.client._users.length > 1) {
                    $('#remote_video')
                        .text('Client is on a call. Kindly call back.')
                        .css({'text-align':'center', 'color':'#ffffff','padding-top': '250px'})

                    if (mediaType === "video") {
                        setTimeout(() => {
                            leaveChannel()
                            $('#clickable_area').show()
                            $('.video-call-area').hide()
                            $('#local_video').hide()
                        }, 3000);

                    }else if(mediaType === "audio"){
                        setTimeout(() => {
                            leaveChannelVoice()
                            $('#clickable_area').show()
                            $('.voice-call-area').hide()
                        }, 3000);
                    }
                }else{
                    if (mediaType === "video") {
                        displayRemoteVideo(user);
                    }
                    if (mediaType === "audio") {
                        user.audioTrack.play();
                    }
                }
            });

            rtc.client.on("user-unpublished", (user) => {
                const remotePlayerContainer = document.getElementById(user.uid);
                remotePlayerContainer && remotePlayerContainer.remove();
            });
        }

        // Display remote video
        function displayRemoteVideo(user) {
            const remoteVideoTrack = user.videoTrack;
            const remotePlayerContainer = document.getElementById("remote_video");
            // remotePlayerContainer.id = user.uid.toString();
            // remotePlayerContainer.textContent = `Remote user ${user.uid}`;
            // remotePlayerContainer.style.width = "100%";
            // remotePlayerContainer.style.height = "250px";
            // remotePlayerContainer.style.padding = "20px";
            // document.body.append(remotePlayerContainer);
            remoteVideoTrack.play(remotePlayerContainer);
        }

        // Join a channel and publish local media
        async function joinChannel() {
            await rtc.client.join(options.appId, options.channel, options.token, options.uid);
            await createAndPublishLocalTracks();
            displayLocalVideo();
            console.log("Publish success!");

            $('#local_video').show()
            $('#join-video-call').hide()
            $('#leave-video-call').show()
            $('#cancel-video-call').hide()

            let urlParams = new URLSearchParams(window.location.search);

            if(urlParams.has('host')){
                $('#remote_video')
                    .text('Waiting...')
                    .css({'text-align':'center', 'color':'#ffffff','padding-top': '250px'})

                // Send notification to BE App
                let payload = {
                    callType: 'video',
                    flowHash: "{{$flow->flow_hash}}",
                    visitorHost: urlParams.get('host'),
                    eventType: 'joined channel'
                }
                sendCallInvitation(payload)
            }
        }

        // Join the channel and publish local audio
        async function joinChannelVoice() {
            await rtc.client.join(options.appId, options.channel, options.token, options.uid);
            await publishLocalAudio();
            console.log("Publish success!");

            $('#join-voice-call').hide()
            $('#leave-voice-call').show()
            $('#cancel-voice-call').hide()
            $('.joined-channel-mic').show()

            let urlParams = new URLSearchParams(window.location.search);

            if(urlParams.has('host')){
                // Send notification to BE App
                let payload = {
                    callType: 'audio',
                    flowHash: "{{$flow->flow_hash}}",
                    visitorHost: urlParams.get('host'),
                    eventType: 'joined channel'
                }
                sendCallInvitation(payload)
            }
        }

        // Publish local audio and video tracks
        async function createAndPublishLocalTracks() {
            rtc.localAudioTrack = await AgoraRTC.createMicrophoneAudioTrack();
            rtc.localVideoTrack = await AgoraRTC.createCameraVideoTrack();
            await rtc.client.publish([rtc.localAudioTrack, rtc.localVideoTrack]);
        }

        // Publish local audio track
        async function publishLocalAudio() {
            rtc.localAudioTrack = await AgoraRTC.createMicrophoneAudioTrack();
            await rtc.client.publish([rtc.localAudioTrack]);
        }

        // Display local video
        function displayLocalVideo() {
            // const localPlayerContainer = document.createElement("div");
            const localPlayerContainer = document.getElementById("local_video");
            // localPlayerContainer.id = options.uid;
            // localPlayerContainer.textContent = `Local user ${options.uid}`;
            // localPlayerContainer.style.width = "100%";
            // localPlayerContainer.style.height = "250px";
            // localPlayerContainer.style.padding = "20px";
            // document.body.append(localPlayerContainer);
            rtc.localVideoTrack.play(localPlayerContainer);
            console.log(options.uid)
        }

        // Leave the channel and clean up
        async function leaveChannel() {
            // Close local tracks
            rtc.localAudioTrack.close();
            rtc.localVideoTrack.close();
            // Remove local video container
            const localPlayerContainer = document.getElementById(options.uid);
            localPlayerContainer && localPlayerContainer.remove();
            // Remove all remote video containers
            rtc.client.remoteUsers.forEach((user) => {
                const playerContainer = document.getElementById(user.uid);
                playerContainer && playerContainer.remove();
            });
            // Leave the channel
            await rtc.client.leave();
            $('#join-video-call').show()
            $('#leave-video-call').hide()
            $('#cancel-video-call').show()

            $('#clickable_area').show()
            $('.video-call-area').hide()
            $('#local_video').hide()

            $('#remote_video').empty('')
        }

        // Leave the channel and clean up
        async function leaveChannelVoice() {
            rtc.localAudioTrack.close(); // Stop local audio
            await rtc.client.leave();    // Leave the channel
            console.log("Left the channel.");
            $('#join-voice-call').show()
            $('#leave-voice-call').hide()
            $('#cancel-voice-call').show()

            $('#clickable_area').show()
            $('.voice-call-area').hide()
            $('.joined-channel-mic').hide()
        }

        // Set up button click handlers
        function setupButtonHandlers() {
            document.getElementById("join-video-call").onclick = joinChannel;
            document.getElementById("leave-video-call").onclick = leaveChannel;
            document.getElementById("join-voice-call").onclick = joinChannelVoice;
            document.getElementById("leave-voice-call").onclick = leaveChannelVoice;
        }

        $('#share-video-call').click(function(){
            AgoraRTC.createScreenVideoTrack({
                // Configure screen sharing encoding parameters, see API documentation for details
                encoderConfig: "1080p_1",
                // Set the video transmission optimization mode to prioritize quality ("detail"), or smoothness ("motion")
                optimizationMode: "detail"
            }).then(localScreenTrack => {
                const localPlayerContainer = document.getElementById("screen_video");
                localPlayerContainer.style.display = 'block'
                // document.body.append(localPlayerContainer);
                localScreenTrack.play(localPlayerContainer);
            });
        })

        $('#unmute-video-call').click(function(){
            rtc.localAudioTrack.setMuted(false);
            $(this).hide()
            $('#mute-video-call').show()
        })
        $('#mute-video-call').click(function(){
            rtc.localAudioTrack.setMuted(true);
            $('#unmute-video-call').show()
            $(this).hide()
        })

        $('#unmute-voice-call').click(function(){
            rtc.localAudioTrack.setMuted(false);
            $(this).hide()
            $('#mute-voice-call').show()
        })
        $('#mute-voice-call').click(function(){
            rtc.localAudioTrack.setMuted(true);
            $('#unmute-voice-call').show()
            $(this).hide()
        })

        $('#cancel-video-call').click(function(){
            $('#clickable_area').show()
            $('.video-call-area').hide()
            $('#local_video').hide()
        })
        $('#cancel-voice-call').click(function(){
            $('#clickable_area').show()
            $('.voice-call-area').hide()
        })

        function sendCallInvitation(payload){
            $.ajax({
                method: 'POST',
                url: "/api/widget/webhook",
                data: payload,
                success: function(res){

                },
                error: function(err){
                    console.log(err)
                }
            })
        }

        // Start the basic call
        function startBasicCall() {
            initializeClient();
            window.onload = setupButtonHandlers;
        }
        startBasicCall();


        //-------------------------------------------------------------------------------------
        // LIVE CHAT REALTIME BY ABLY
        var chatUser = null;
        var flowOwner = "{{$flow->user_id}}";
        var channelName = null;
        var currentChannel = null;
        var initMessage = ''
        var ably;

        // Set chat user
        $('.sendChatUserInfo').click(function(){
            let sendBtn = $(this)
            let payload = {
                fullname: $('#liveChat-fullname').val(),
                email: $('#liveChat-email').val(),
                message: $('#liveChat-text').val(),
                uid: flowOwner
            }
            let isValidated = false
            $('.liveChat-general-error').hide().text('')

            // Validate fields
            if(!payload.fullname){
                $('.liveChat-name-error').show().text('Field is required')
                isValidated = false
            }
            if(!payload.email){
                $('.liveChat-email-error').show().text('Field is required')
                isValidated = false
            }
            if(!payload.message){
                $('.liveChat-text-error').show().text('Field is required')
                isValidated = false
            }
            if(payload.fullname && payload.email && payload.message){
                $('.liveChat-name-error').hide()
                $('.liveChat-email-error').hide()
                $('.liveChat-text-error').hide()
                isValidated = true
            }
            if(!isValidated) return;
            sendBtn.attr('disabled', true).text('Sending...')

            $.ajax({
                method: 'POST',
                url: "/api/chat/set-user",
                data: payload,
                success: function(res){
                    sendBtn.attr('disabled', false)
                    $('#liveChat-fullname').val('')
                    $('#liveChat-email').val('')
                    $('#liveChat-text').val('')
                    
                    setTimeout(() => {
                        sendBtn.text('Send')
                    }, 2000);

                    $('#liveChatModal').modal('hide');
                    $('.live-chat-area').show()

                    chatUser = res.data
                    channelName = res.data.channel_name
                    initMessage = res.message

                    if(!channelName)
                        createNewChannel(res.data.id)
                    else
                        subscribeToChannel(channelName)
                },
                error: function(err){
                    sendBtn.attr('disabled', false)
                    $('.liveChat-general-error').show().text(err.responseJSON.message)
                }
            })
        })

        // Initialize Ably websocket
        const initAbly = () => {
            ably = new Ably.Realtime({ key: "{{env('VITE_ABLY_API_KEY')}}" });
            
            ably.connection.on(stateChange => {
                console.log(stateChange.current)
            })
        }
        initAbly()

        const createNewChannel = (recipientId) => {
            $.ajax({
                url: '/api/chat/create-channel/'+recipientId,
                method: 'GET',
                data: { wuid: flowOwner },
                success: function (res) {
                    subscribeToChannel(res.channel_name);
                },
            });
        }

        const subscribeToChannel = (channelName) => {
            // Unsubscribe from the current channel if it exists
            if (currentChannel) {
                currentChannel.unsubscribe();
            }

            // Get the channel for this conversation pair
            currentChannel = ably.channels.get(channelName);
            currentChannel.subscribe(function (message) {
                displayMessage(message, chatUser.username);
            });
            $('.liveChat-send-message').attr('data-channel', currentChannel)

            if(initMessage)
                currentChannel.publish(currentChannel.name, { text: initMessage, sender:'client' });
        }

        const displayMessage = (messageObject, recipientName) => {
            var isLocalSender = messageObject.connectionId == ably.connection.id;
            
            if(isLocalSender){
                $('#chat-container').append(`<li class="flex ms-auto gap-x-2 sm:gap-x-4 mt-3">
                        <div class="grow text-end space-y-3">
                            <div class="inline-block bg-white rounded-2xl p-2 shadow-sm">
                                <p class="text-sm text-black">${messageObject.data.text}</p>
                            </div>
                        </div>
                    </li>`);
            }else {
                $('#chat-container').append(`<li class="max-w-lg flex gap-x-2 sm:gap-x-4 me-11 mt-3">
                        <img src="https://ui-avatars.com/api/?name={!! $flow->user->name !!}&rounded=true&background=random" class="size-[30px]" style="width: 30px;" alt="">
                        <div class="bg-white border border-gray-200 rounded-2xl p-2 space-y-3 dark:bg-neutral-900 dark:border-neutral-700">
                            <p class="text-sm text-black">${messageObject.data.text}</p>
                        </div>
                    </li>`)
            }
        }

        $('.liveChat-send-message').click(function(){
            var message = $('.msg-input').val().trim();

            if(message) {
                currentChannel.publish(currentChannel.name, { text: message, sender:'client' });
                $('.msg-input').val('')
                // send to DB
                $.ajax({
                    url: '/api/chat/store',
                    method: 'POST',
                    data: {
                        from_user_id: chatUser.u_hash,
                        to_user_id: flowOwner,
                        message: message,
                        with_user_id: flowOwner
                    },
                    success: function (res) {},
                });
            }
        })
    })
</script>
</body>
</html>