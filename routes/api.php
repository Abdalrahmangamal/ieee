<?php

use App\Http\Controllers\Api\HiringApplicationController;
use App\Http\Controllers\Api\SignalSubmissionController;
use Illuminate\Support\Facades\Route;

Route::get('/signal/options', [SignalSubmissionController::class, 'options']);
Route::post('/signal/submit', [SignalSubmissionController::class, 'store']);
Route::post('/apply/submit', [HiringApplicationController::class, 'store']);

// TODO: secure admin endpoints with authentication before production launch.
Route::get('/signal/submissions', [SignalSubmissionController::class, 'index']);
Route::get('/hiring-applications', [HiringApplicationController::class, 'index']);
