<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\PublicController;
use App\Http\Controllers\Api\AdminController;

// Public API endpoints
Route::prefix('api')->group(function () {
    Route::get('/settings', [PublicController::class, 'getSettings']);
    Route::get('/services', [PublicController::class, 'getServices']);
    Route::get('/gallery', [PublicController::class, 'getGallery']);
    Route::get('/directors', [PublicController::class, 'getDirectors']);
    Route::get('/boot', [PublicController::class, 'getBootData']);

    // Admin Authentication endpoints
    Route::post('/admin/login', [AdminController::class, 'login']);
    Route::post('/admin/logout', [AdminController::class, 'logout']);
    Route::get('/admin/me', [AdminController::class, 'me']);

    // Protected Admin Panel APIs
    Route::middleware('auth')->group(function () {
        Route::get('/admin/overview', [AdminController::class, 'getOverview']);
        Route::post('/admin/settings', [AdminController::class, 'updateSettings']);
        Route::post('/admin/settings/logo', [AdminController::class, 'uploadLogo']);

        // Services CRUD
        Route::get('/admin/services', [AdminController::class, 'getServices']);
        Route::post('/admin/services', [AdminController::class, 'storeService']);
        Route::put('/admin/services/{service}', [AdminController::class, 'updateService']);
        Route::delete('/admin/services/{service}', [AdminController::class, 'destroyService']);

        // Gallery CRUD
        Route::get('/admin/gallery', [AdminController::class, 'getGallery']);
        Route::post('/admin/gallery', [AdminController::class, 'storeGallery']);
        Route::delete('/admin/gallery/{gallery}', [AdminController::class, 'destroyGallery']);

        // Directors CRUD
        Route::get('/admin/directors', [AdminController::class, 'getDirectors']);
        Route::post('/admin/directors', [AdminController::class, 'storeDirector']);
        Route::post('/admin/directors/{director}', [AdminController::class, 'updateDirector']);
        Route::delete('/admin/directors/{director}', [AdminController::class, 'destroyDirector']);

        // Users CRUD
        Route::get('/admin/users', [AdminController::class, 'getUsers']);
        Route::post('/admin/users', [AdminController::class, 'storeUser']);
        Route::put('/admin/users/{user}', [AdminController::class, 'updateUser']);
        Route::delete('/admin/users/{user}', [AdminController::class, 'destroyUser']);
    });
});


// React Single Page App Catch-All Route
Route::get('/{any}', function () {
    return view('app');
})->where('any', '.*');
