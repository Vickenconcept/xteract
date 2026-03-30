<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        <title>{{ config('app.name') }}</title>
        <link rel="icon" type="image/png" href="{{ asset('components/images/Xteract-fav.png') }}">

        <!-- Fonts -->
        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=figtree:400,600&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css?family=Work+Sans&display=swap" rel="stylesheet" />

        <!-- Libs CSS -->
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900&display=swap" />
        
        <!-- Styles -->
        <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Abel|Akronim|Allerta|Almendra+Display|Amaranth|Archivo|Astloch|Bangers|Bonbon|Butcherman|Butterfly+Kids|Caesar+Dressing|Capriola|Carme|Carter+One|Chewy|Chivo|Clicker+Script|Codystar|Concert+One|Crafty+Girls|Creepster|Delius+Swash+Caps|Diplomata|Eater|Emblema+One|Fascinate|Faster+One|Flavors|Fugaz+One|Gloria+Hallelujah|Grand+Hotel|Great+Vibes|Happy+Monkey|Henny+Penny|Iceberg|Kavoon|League+Script|Lemon|Life+Savers|Lily+Script+One|Limelight|Lobster|Londrina+Outline|Luckiest+Guy|Maven+Pro|Metal+Mania|Montserrat|Muli|Nosifer|Offside|Oleo+Script|Oswald|Pacifico|Poppins|Quicksand|Rock+Salt|Sarina|Shojumaru|Slackey|var(--font_family)|Underdog|UnifrakturCook:700|UnifrakturMaguntia|Vampiro+One">

        <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.1.1/jquery.min.js"></script>
        <script src="https://cdnjs.cloudflare.com/ajax/libs/RecordRTC/5.6.2/RecordRTC.js"></script>

        <style>
            button:disabled {
                cursor: not-allowed;
                pointer-events: all !important;
            }
        </style>
        <!-- <script src="https://cdn.tailwindcss.com"></script> -->
    </head>
    <body class="font-sans antialiased" style="font-family: Inter,sans-serif;">
        <div id="app"></div>
        @vite('resources/js/app.js')
    </body>
</html>