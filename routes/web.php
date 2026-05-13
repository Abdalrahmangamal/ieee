<?php

use Illuminate\Support\Facades\Route;

Route::redirect('/', '/signal');

Route::view('/signal', 'app');
Route::view('/apply', 'app');
Route::view('/thanks', 'app');
Route::view('/admin/signal-submissions', 'app');
Route::view('/admin/hiring-applications', 'app');
