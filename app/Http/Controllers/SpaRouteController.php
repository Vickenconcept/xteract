<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SpaRouteController extends Controller
{
    public function index()
    {        
        return view('app');
    }

    public function timezones()
    {
        return \App\Models\Timezone::all();
    }
}
