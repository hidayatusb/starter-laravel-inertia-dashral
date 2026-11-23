<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" @class(['dark' => ($appearance ?? 'system') == 'dark'])>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        <link rel="icon" href="/favicon.ico" sizes="any">
        <link rel="icon" href="/favicon.svg" type="image/svg+xml">
        <link rel="apple-touch-icon" href="/apple-touch-icon.png">

        {{-- Restore theme/sidebar/input modality before paint (Dashral starter). --}}
        <script>
            (function(){try{var r=document.documentElement;var h={"classic":"/dashboard"};var b="classic";var t=b;for(var x in h){var p=h[x];if(p!=="/"&&(location.pathname===p||location.pathname.indexOf(p+"/")===0))t=x}r.setAttribute("data-template",t);var k=t===b?"dashral-theme":"dashral-theme-"+t;var s=JSON.parse(localStorage.getItem(k)||"{}");var f={"classic":{"primary":"blue","light":"neutral","dark":"default","card":"default","radius":"lg","font":"inter"}}[t];for(var q in f){if(!s[q])s[q]=f[q]};var d={"primary":"black","light":"neutral","dark":"default","card":"default","radius":"lg","font":"inter"};for(var n in d){if(s[n]&&s[n]!==d[n])r.setAttribute("data-"+n,s[n])}if(s.mono)r.setAttribute("data-mono","");if(s.reduceMotion)r.setAttribute("data-motion","reduce")}catch(e){}})();
            (function(){try{if(localStorage.getItem("dashral-sidebar")==="collapsed")document.documentElement.setAttribute("data-sidebar","collapsed")}catch(e){}})();
            (function(){var r=document.documentElement;function s(v){if(r.dataset.input!==v)r.dataset.input=v}addEventListener("pointerdown",function(){s("pointer")},true);addEventListener("keydown",function(e){if(!e.metaKey&&!e.ctrlKey&&!e.altKey)s("keyboard")},true)})();
        </script>

        @fonts

        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        <x-inertia::head>
            <title>{{ config('app.name', 'Laravel') }}</title>
        </x-inertia::head>
    </head>
    <body class="font-sans antialiased">
        <x-inertia::app />
    </body>
</html>
