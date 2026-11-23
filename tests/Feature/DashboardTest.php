<?php

test('dashboard page renders the inertia dashboard component', function () {
    $response = $this->get(route('dashboard'));

    $response->assertOk();
    $response->assertInertia(fn ($page) => $page->component('dashboard'));
});

test('settings page renders the inertia settings component', function () {
    $response = $this->get(route('settings'));

    $response->assertOk();
    $response->assertInertia(fn ($page) => $page
        ->component('settings')
        ->where('tab', null));
});

test('settings page passes the tab query to inertia props', function () {
    $response = $this->get(route('settings', ['tab' => 'appearance']));

    $response->assertOk();
    $response->assertInertia(fn ($page) => $page
        ->component('settings')
        ->where('tab', 'appearance'));
});
