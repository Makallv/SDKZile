<?php

use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Response;
use Illuminate\Support\Facades\Route;

// Serve local WordPress uploads directly from web_volumes volume,
// automatically upgrading resized WP thumbnails (-WxH) to full-resolution originals when available.
$serveUpload = function (string $path) {
    $baseDir = base_path('web_volumes/volumes/wp_zile_uploads/_data');
    $cleanPath = ltrim(str_replace('\\', '/', $path), '/');

    if (str_contains($cleanPath, '..')) {
        abort(404);
    }

    $targetPath = null;

    if (preg_match('/^(.+)-\d+x\d+(\.(?:jpe?g|png|webp|gif))$/i', $cleanPath, $m)) {
        $originalPath = $baseDir . '/' . $m[1] . $m[2];
        $scaledPath = $baseDir . '/' . $m[1] . '-scaled' . $m[2];

        if (File::exists($originalPath)) {
            $targetPath = $originalPath;
        } elseif (File::exists($scaledPath)) {
            $targetPath = $scaledPath;
        }
    }

    if (!$targetPath) {
        $fullPath = $baseDir . '/' . $cleanPath;
        if (!File::exists($fullPath)) {
            abort(404);
        }
        $targetPath = $fullPath;
    }

    return Response::file($targetPath, [
        'Cache-Control' => 'public, max-age=86400',
    ]);
};

Route::get('/wp-content/uploads/{path}', $serveUpload)->where('path', '.*');

Route::get('/uploads/{path}', $serveUpload)->where('path', '.*');

// Single Page Application catch-all route
Route::get('/{any?}', function () {
    return view('app');
})->where('any', '.*');
