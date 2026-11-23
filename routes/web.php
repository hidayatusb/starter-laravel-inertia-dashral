<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::inertia('/dashboard', 'dashboard')->name('dashboard');

Route::get('/settings', function (Request $request) {
    $tab = $request->string('tab')->toString();

    return inertia('settings', [
        'tab' => $tab !== '' ? $tab : null,
    ]);
})->name('settings');
