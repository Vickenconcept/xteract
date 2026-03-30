<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\SpaRouteController;
use App\Http\Controllers\FlowController;
use App\Http\Controllers\WebhookController;
use App\Http\Controllers\JVZooIPNController;

Route::get('/404/unpublished', function() {
    return view('errors.unpublished');
})->name('unpublished');


Route::post('/ipn/jvzoo', [JVZooIPNController::class, 'JVZoo'])->name('jvzoo');
Route::post('/{provider}/webhook', WebhookController::class);
Route::get('/{urlTag}', [FlowController::class, 'preview'])->name('flow.preview');
Route::get('/render/{flowHash}', [FlowController::class, 'render'])->name('flow.render');
Route::get('/{any}', [SpaRouteController::class, 'index'])->where('any', '^(?!api).*$');