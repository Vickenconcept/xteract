<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Authenticate\LoginController;
use App\Http\Controllers\Authenticate\RegisterController;
use App\Http\Controllers\Authenticate\ProfileController;
use App\Http\Controllers\Authenticate\ForgotPasswordController;
use App\Http\Controllers\Authenticate\ResetPasswordController;
use App\Http\Controllers\Authenticate\LogoutController;
use App\Http\Controllers\IntegrationController;
use App\Http\Controllers\AssetLibraryController;
use App\Http\Controllers\WidgetController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\EditorController;
use App\Http\Controllers\FlowController;
use App\Http\Controllers\AudienceController;
use App\Http\Controllers\InteractionController;
use App\Http\Controllers\AppNotificationController;
use App\Http\Controllers\ChatController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\AiVideoGeneratorController;
use App\Http\Controllers\WebhookController;

Route::middleware(['auth:sanctum','verified'])->group(function() {
    Route::get('user', function (Request $request) {
        return $request->user();
    });

    Route::put('profile/update', [ProfileController::class, 'updateProfile']);
    Route::put('password/update', [ProfileController::class, 'updatePassword']);
    Route::post('logout', LogoutController::class);

    Route::get('dashboard/card-stats', [DashboardController::class, 'cardStats']);

    // AI video generator
    Route::controller(AiVideoGeneratorController::class)
        ->prefix('ai')
        ->group(function () {
            Route::post('content', 'generateAiScript');
            Route::get('languages', 'pipioVideoLanguage');
            Route::get('script', 'lastVideoScript');
            Route::get('actors', 'getAiActors');
            Route::post('generate-video', 'generateAiVideo');
            Route::get('video-status/{videoId}', 'checkAiVideoStatus');
            Route::get('save-status/{videoId}', 'checkAiVideoSaveStatus');
        });

    // Editor
    Route::controller(EditorController::class)
        ->prefix('editor')
        ->group( function () {
            Route::get('element-assets', 'getElementAssets');
            Route::get('template-assets', 'getTemplateAssets');
            Route::get('template/{id}', 'getTemplate');
            Route::post('card-post', 'getCardPost');
    });

    // Flow
    Route::controller(FlowController::class)
        ->prefix('flow')
        ->group( function () {
            Route::get('/', 'index');
            Route::post('store', 'store');
            Route::get('{id}/show', 'show');
            Route::put('{id}/update', 'update');
            Route::post('{id}/duplicate', 'duplicate');
            Route::delete('{id}/delete', 'destroy');
    });

    // Audience
    Route::controller(AudienceController::class)
        ->prefix('audience')
        ->group( function () {
            Route::get('/', 'index');
            Route::delete('{id}/delete', 'destroy');
            Route::post('export', 'exportToCSV');
            Route::post('export-esp', 'exportToEsp');
    });

    // Interaction
    Route::controller(InteractionController::class)
        ->prefix('interaction')
        ->group( function () {
            Route::get('/{fid}', 'index');
            Route::delete('{id}/delete', 'destroy');
            Route::post('export/{fid}', 'exportToCSV');
            Route::post('reply/{id}', 'replyMessage');
    });

    // Integration
    Route::controller(IntegrationController::class)
        ->prefix('integration')
        ->group( function () {
            Route::get('/', 'index');
            Route::post('store', 'store');
            Route::post('{id}/disconnect', 'destroy');
    });

    // AssetLibrary
    Route::controller(AssetLibraryController::class)
        ->prefix('asset')
        ->group( function () {
            Route::get('/', 'index');
            Route::post('upload', 'store');
            Route::post('upload-recorded', 'storeRecordedVideo');
            Route::put('{id}/move', 'update');
            Route::delete('{id}/delete', 'destroy');
    });

    // Widget controller
    Route::controller(WidgetController::class)
        ->prefix('widget')
        ->group( function () {
            Route::get('/', 'index');
            Route::post('store', 'store');
            Route::put('{id}/update', 'update');
            Route::delete('{id}/delete', 'destroy');
    });

    // AppNotificationController
    Route::controller(AppNotificationController::class)
        ->prefix('notification')
        ->group( function () {
            Route::get('/', 'index');
            Route::get('shortlist', 'shortlist');
            Route::get('unseen', 'unseenChecker');
            Route::post('store', 'store');
            Route::put('mark-seen', 'markAsSeen');
            Route::delete('{id}/delete', 'destroy');
            Route::post('bulk/delete', 'bulkDestroy');
    });

    // Chat controller
    Route::controller(ChatController::class)
        ->prefix('chat')
        ->group( function () {
            Route::get('contacts', 'contacts');
            Route::get('history/{recipient}', 'chatHistory');
    });

    // Users
    Route::controller(UserController::class)
        ->prefix('user')
        ->group(function() {
            Route::get('/', 'users');
            Route::get('/reseller', 'resellerUsers');
            Route::post('store', 'store');
            Route::put('update/{id}', 'update');
            Route::delete('delete/{id}', 'destroy');
            Route::get('/role-select', 'roles');
            Route::get('/role-select/reseller', 'resellerRoles');
    });
});

Route::post('auth/login', LoginController::class);
Route::post('auth/register', RegisterController::class);
Route::post('forgot-password', ForgotPasswordController::class);
Route::post('reset-password', ResetPasswordController::class);

Route::post('flow-stat/store', [FlowController::class, 'storeStats']);
Route::post('engage/{id}/store', [FlowController::class, 'storeEngagement']);
Route::post('feedback/{id}/store', [FlowController::class, 'storeFeedback']);
Route::post('sms/{id}/send', [FlowController::class, 'sendSMS']);
Route::post('phone-call/{id}/send', [FlowController::class, 'phoneCall']);
Route::post('agora/generate-token/{flowHash}', [FlowController::class, 'generateAgoraToken']);
Route::get('widget/show/{widgetId}', [WidgetController::class, 'show']);
Route::post('/{provider}/webhook', WebhookController::class);

Route::post('chat/set-user', [ChatController::class, 'setChatUser']);
Route::get('chat/create-channel/{recipientId}', [ChatController::class, 'createChannel']);
Route::post('chat/store', [ChatController::class, 'storeMessage']);
