<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Log;

class EditorController extends Controller
{
    public function getElementAssets(Request $request)
    {
        $type = $request->query('type');
        $assets = array();

        if(isset($type)){
            $templateDir = public_path('templates/'.$type);
            $dir = new \DirectoryIterator($templateDir);

            foreach ($dir as $fileinfo) {
                if (!$fileinfo->isDot()) {
                    array_push($assets, '/templates/'.$type.'/'.$fileinfo->getFilename());
                }
            }
        }
        return response()->json([
            'data' => $assets
        ]);
    }

    public function getTemplateAssets(Request $request)
    {
        $category = $request->query('category');
        $assets = array();

        if(isset($category)){
            $templateDir = public_path('templates/flow-previews');
            $dir = new \DirectoryIterator($templateDir);

            foreach ($dir as $fileinfo){
                if(!$fileinfo->isDot()){
                    $filename = explode('-', $fileinfo->getFilename());
                    $templateId = explode('.', $filename[1]);

                    if($category == 'all'){
                        array_push($assets, (object)[
                            'image' => '/templates/flow-previews/'.$fileinfo->getFilename(),
                            'templateId' => (int)$templateId[0],
                            'category' => $filename[0]
                        ]);
                    }else {
                        if($category == $filename[0]){
                            array_push($assets, (object)[
                                'image' => '/templates/flow-previews/'.$fileinfo->getFilename(),
                                'templateId' => (int)$templateId[0],
                                'category' => $filename[0]
                            ]);
                        }else if($category == 'lead-funnels' && $filename[0] == 'leadfunnels'){
                            array_push($assets, (object)[
                                'image' => '/templates/flow-previews/'.$fileinfo->getFilename(),
                                'templateId' => (int)$templateId[0],
                                'category' => $filename[0]
                            ]);
                        }
                    }
                }
            }
        }

        return response()->json([
            'data' => $assets
        ]);
    }

    public function getTemplate(string $id)
    {
        return response()->json([
            'template' => config('editortemplates.'.$id)
        ]);
    }

    public function getCardPost(Request $request)
    {
        $data = $request->validate([
            'url' => ['required','url'],
            'source' => ['required','string'],
        ]);

        switch ($data['source']) {
            case 'X':
                // Extract post ID
                $pid = $this->extractTwitterPostId($data['url']);

                // Get Tweet Details
                $response = Http::withHeaders([
                        'x-rapidapi-host' => 'twitter241.p.rapidapi.com',
                        'x-rapidapi-key' => env('RAPID_API_KEY')
                    ])
                    ->withQueryParameters([
                        'pid' => $pid,
                    ])
                    ->get('https://twitter241.p.rapidapi.com/tweet')
                    ->throw()
                    ->json();

                $tweet = $response['tweet'];

                // Get Users By IDs
                $response = Http::withHeaders([
                        'x-rapidapi-host' => 'twitter241.p.rapidapi.com',
                        'x-rapidapi-key' => env('RAPID_API_KEY')
                    ])
                    ->withQueryParameters([
                        'users' => $tweet['user_id_str'],
                    ])
                    ->get('https://twitter241.p.rapidapi.com/get-users')
                    ->throw()
                    ->json();

                $profile = $response['result']['data']['users'][0]['result']['legacy'];

                $res = [
                    'type' => 'twitter',
                    'url' => $data['url'],
                    'meta' => [
                        'date' => $tweet['created_at'],
                        'description' => $tweet['full_text'],
                        'avatar' => $profile['profile_image_url_https'],
                        'username' => $profile['screen_name'],
                        'name' => $profile['name']
                    ]
                ];
                break;

            case 'youtube':
                $videoId = $this->extractTYVideoId($data['url']);

                $response = Http::withQueryParameters([
                        'part' => 'snippet,contentDetails,statistics',
                        'id' => $videoId,
                        'key' => env('YOUTUBE_KEY')
                    ])
                    ->get('https://www.googleapis.com/youtube/v3/videos')
                    ->throw()
                    ->json();

                $item = $response['items'][0];

                $res = [
                    'type' => 'youtube',
                    'url' => 'https://www.youtube.com/embed/'.$videoId,
                    'meta' => [
                        'image' => $item['snippet']['thumbnails']['high']['url'],
                        'author' => $item['snippet']['channelTitle'],
                        'title' => $item['snippet']['title'],
                        'iframe' => '<iframe width="420" height="315" src="https://www.youtube.com/embed/'.$videoId.'"></iframe>'
                    ]                    
                ];
                break;

            case 'amazon':
                try {
                    $productId = $this->extractAmazonProductId($data['url']);
                } catch (\Throwable $th) {
                    Log::info($th);
                    return response()->json([
                        'message' => $th->getMessage()
                    ], 422);
                }

                $response = Http::withHeaders([
                        'x-rapidapi-host' => 'amazon23.p.rapidapi.com',
                        'x-rapidapi-key' => env('RAPID_API_KEY')
                    ])
                    ->withQueryParameters([
                        'asin' => $productId,
                        'country' => 'US'
                    ])
                    ->get('https://amazon23.p.rapidapi.com/product-details')
                    ->throw()
                    ->json();

                $item = $response['result'][0];

                $res = [
                    'type' => 'amazon',
                    'url' => $data['url'],
                    'meta' => [
                        'title' => $item['title'],
                        'price' => $item['price']['current_price'],
                        'image' => ['url' => $item['main_image']]
                    ]
                ];
                break;

            case 'shopify':
                $response = Http::withHeaders([
                        'x-rapidapi-host' => 'shopify-fast-scraper.p.rapidapi.com',
                        'x-rapidapi-key' => env('RAPID_API_KEY')
                    ])
                    ->withQueryParameters([
                        'url' => $data['url'],
                    ])
                    ->get('https://shopify-fast-scraper.p.rapidapi.com/store')
                    ->throw()
                    ->json();

                $item = $response['products'][0];

                $res = [
                    'type' => 'shopify',
                    'url' => $data['url'],
                    'meta' => [
                        'title' => $item['title'],
                        'price' => $item['variants'][0]['price'],
                        'image' => ['url' => $item['images'][0]['src']]
                    ]
                ];
                break;

            case 'soundcloud':
                $res = [
                    'type' => 'soundcloud',
                    'url' => $data['url'],
                    'meta' => []
                ];
                break;

            case 'website':
                $meta_tags = get_meta_tags($data['url']);

                if (empty($meta_tags)) {
                    throw new \Exception("No meta tags found.", 1);
                } else {
                    $res = [
                        'type' => 'website',
                        'url' => $data['url'],
                        'meta' => [
                            'title' => $meta_tags['description'],
                            'hostname' => parse_url($data['url'], PHP_URL_HOST),
                            'url' => $data['url'],
                            'logo' => [
                                'url' => null
                            ]
                        ]
                    ];
                }
                break;

            case 'blog':
                $response = Http::withHeaders([
                        'x-rapidapi-host' => 'article-scraper5.p.rapidapi.com',
                        'x-rapidapi-key' => env('RAPID_API_KEY'),
                        'Content-Type' => 'application/json'
                    ])
                    ->post('https://article-scraper5.p.rapidapi.com/urltextextract', [
                        'url' => $data['url']
                    ])
                    ->throw()
                    ->json();
                
                $res = [
                    'type' => 'blog',
                    'url' => $data['url'],
                    'meta' => [
                        'title' => $response['title'],
                        'date' => null,
                        'logo' => ['url' => null]
                    ]
                ];
                break;
        }

        return response()->json([
            'data' => $res
        ]);
    }

    public function extractTYVideoId($url)
    {
        $videoId = "";
        
        if(strpos($url, 'https://www.youtube.com/watch?v=') !== false) {
            $videoId = str_replace("https://www.youtube.com/watch?v=", "", $url);
        }else if(strpos($url, 'https://youtube.com/watch?v=') !== false) {
            $videoId = str_replace("https://youtube.com/watch?v=", "", $url);
        }else if(strpos($url, 'https://youtu.be/') !== false) {
            $videoId = str_replace("https://youtu.be/", "", $url);
        }
        return $videoId;
    }

    public function extractAmazonProductId($url)
    {
        if(str_starts_with($url, 'https://www.amazon.com'))
            return explode('/', $url)[5];
        else
            throw new \Exception("Invalid product URL", 1);
    }

    public function extractTwitterPostId($url)
    {
        if(str_starts_with($url, 'https://x.com') || str_starts_with($url, 'https://twitter.com'))
            return explode('/', $url)[5];
        else
            throw new \Exception("Invalid X URL", 1);
    }
}
