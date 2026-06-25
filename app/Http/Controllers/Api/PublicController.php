<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\SiteSetting;
use App\Models\Service;
use App\Models\Gallery;
use App\Models\Director;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;

class PublicController extends Controller
{
    // Fetch all settings as key-value pairs
    public function getSettings()
    {
        $settings = SiteSetting::all()->pluck('value', 'key');
        return response()->json($settings);
    }

    // Fetch active services
    public function getServices()
    {
        $services = Service::where('is_active', true)->orderBy('category')->orderBy('title')->get();
        return response()->json($services);
    }

    // Fetch active gallery items
    public function getGallery()
    {
        $gallery = Gallery::where('is_active', true)->get();
        return response()->json($gallery);
    }

    // Fetch active directors ordered by sort_order
    public function getDirectors()
    {
        $directors = Director::where('is_active', true)->orderBy('sort_order')->orderBy('id')->get();
        return response()->json($directors);
    }

    // Consolidated public site bootstrap payload
    public function getBootData()
    {
        return response()->json([
            'settings' => SiteSetting::all()->pluck('value', 'key'),
            'services' => Service::where('is_active', true)->orderBy('category')->orderBy('title')->get(),
            'gallery' => Gallery::where('is_active', true)->get(),
            'directors' => Director::where('is_active', true)->orderBy('sort_order')->orderBy('id')->get(),
        ]);
    }
}
