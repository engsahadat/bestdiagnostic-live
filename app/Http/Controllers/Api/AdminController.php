<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\SiteSetting;
use App\Models\Service;
use App\Models\Gallery;
use App\Models\Director;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;

class AdminController extends Controller
{
    // Authenticate Admin
    public function login(Request $request)
    {
        $credentials = $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
        ]);

        if (Auth::attempt($credentials)) {
            $request->session()->regenerate();
            return response()->json([
                'success' => true,
                'message' => 'Logged in successfully.',
                'user' => Auth::user()
            ]);
        }

        return response()->json([
            'errors' => ['email' => ['The provided credentials do not match our records.']]
        ], 422);
    }

    // Logout Admin
    public function logout(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json([
            'success' => true,
            'message' => 'Logged out successfully.'
        ]);
    }

    // Get current logged in user info
    public function me()
    {
        if (Auth::check()) {
            return response()->json([
                'authenticated' => true,
                'user' => Auth::user()
            ]);
        }

        return response()->json([
            'authenticated' => false
        ], 401);
    }

    // Get Dashboard Metrics
    public function getOverview()
    {
        return response()->json([
            'metrics' => [
                'active_services' => Service::where('is_active', true)->count(),
                'total_gallery'   => Gallery::where('is_active', true)->count(),
                'total_directors' => Director::where('is_active', true)->count(),
            ],
        ]);
    }

    // Update Site Settings Bulk
    public function updateSettings(Request $request)
    {
        $settings = $request->all();

        foreach ($settings as $key => $value) {
            SiteSetting::updateOrCreate(
                ['key' => $key],
                ['value' => $value]
            );
        }

        return response()->json([
            'success' => true,
            'message' => 'Site settings updated successfully!',
            'settings' => SiteSetting::all()->pluck('value', 'key')
        ]);
    }

    // Upload Site Logo
    public function uploadLogo(Request $request)
    {
        $request->validate([
            'logo' => 'required|image|mimes:jpeg,png,jpg,gif,webp,svg|max:2048',
        ]);

        if ($request->hasFile('logo')) {
            // Delete old logo if stored in storage
            $existing = SiteSetting::where('key', 'site_logo')->first();
            if ($existing && $existing->value && str_starts_with($existing->value, '/storage/')) {
                $oldPath = str_replace('/storage/', '', $existing->value);
                Storage::disk('public')->delete($oldPath);
            }

            $path = $request->file('logo')->store('logos', 'public');
            $url = '/storage/' . $path;

            SiteSetting::updateOrCreate(
                ['key' => 'site_logo'],
                ['value' => $url]
            );

            return response()->json(['success' => true, 'logo_url' => $url]);
        }

        return response()->json(['message' => 'Logo upload failed.'], 400);
    }

    // SERVICES CRUD
    public function getServices()
    {
        return response()->json(Service::orderBy('category')->orderBy('title')->get());
    }

    public function storeService(Request $request)
    {
        $data = $request->validate([
            'title'       => 'required|string|max:255',
            'description' => 'required|string',
            'icon'        => 'required|string|max:100',
            'category'    => 'required|string|max:100',
            'price'       => 'nullable|numeric|min:0',
            'is_active'   => 'boolean',
        ]);

        $service = Service::create($data);
        return response()->json($service, 201);
    }

    public function updateService(Request $request, Service $service)
    {
        $data = $request->validate([
            'title'       => 'required|string|max:255',
            'description' => 'required|string',
            'icon'        => 'required|string|max:100',
            'category'    => 'required|string|max:100',
            'price'       => 'nullable|numeric|min:0',
            'is_active'   => 'boolean',
        ]);

        $service->update($data);
        return response()->json($service);
    }

    public function destroyService(Service $service)
    {
        $service->delete();
        return response()->json(['success' => true, 'message' => 'Service deleted successfully.']);
    }

    // GALLERY CRUD
    public function getGallery()
    {
        return response()->json(Gallery::orderBy('id', 'desc')->get());
    }

    public function storeGallery(Request $request)
    {
        $request->validate([
            'image'    => 'required|image|mimes:jpeg,png,jpg,gif,webp|max:5120',
            'title'    => 'nullable|string|max:255',
            'category' => 'nullable|string|max:100',
        ]);

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('gallery', 'public');

            $gallery = Gallery::create([
                'image_path' => '/storage/' . $path,
                'title'      => $request->title,
                'category'   => $request->category ?? 'General',
                'is_active'  => true,
            ]);

            return response()->json($gallery, 201);
        }

        return response()->json(['message' => 'Image upload failed.'], 400);
    }

    public function destroyGallery(Gallery $gallery)
    {
        $path = str_replace('/storage/', '', $gallery->image_path);
        if (Storage::disk('public')->exists($path)) {
            Storage::disk('public')->delete($path);
        }

        $gallery->delete();
        return response()->json(['success' => true, 'message' => 'Gallery item deleted successfully.']);
    }

    // DIRECTORS CRUD
    public function getDirectors()
    {
        return response()->json(Director::orderBy('sort_order')->orderBy('id')->get());
    }

    public function storeDirector(Request $request)
    {
        $request->validate([
            'name'        => 'required|string|max:255',
            'designation' => 'required|string|max:255',
            'photo'       => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:3072',
            'sort_order'  => 'nullable|integer',
            'is_active'   => 'boolean',
        ]);

        $photoPath = null;
        if ($request->hasFile('photo')) {
            $path = $request->file('photo')->store('directors', 'public');
            $photoPath = '/storage/' . $path;
        }

        $director = Director::create([
            'name'        => $request->name,
            'designation' => $request->designation,
            'photo_path'  => $photoPath,
            'sort_order'  => $request->sort_order ?? 0,
            'is_active'   => $request->boolean('is_active', true),
        ]);

        return response()->json($director, 201);
    }

    public function updateDirector(Request $request, Director $director)
    {
        $request->validate([
            'name'        => 'required|string|max:255',
            'designation' => 'required|string|max:255',
            'photo'       => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:3072',
            'sort_order'  => 'nullable|integer',
            'is_active'   => 'boolean',
        ]);

        $photoPath = $director->photo_path;
        if ($request->hasFile('photo')) {
            // Delete old photo
            if ($photoPath && str_starts_with($photoPath, '/storage/')) {
                Storage::disk('public')->delete(str_replace('/storage/', '', $photoPath));
            }
            $path = $request->file('photo')->store('directors', 'public');
            $photoPath = '/storage/' . $path;
        }

        $director->update([
            'name'        => $request->name,
            'designation' => $request->designation,
            'photo_path'  => $photoPath,
            'sort_order'  => $request->sort_order ?? $director->sort_order,
            'is_active'   => $request->boolean('is_active', true),
        ]);

        return response()->json($director);
    }

    public function destroyDirector(Director $director)
    {
        if ($director->photo_path && str_starts_with($director->photo_path, '/storage/')) {
            Storage::disk('public')->delete(str_replace('/storage/', '', $director->photo_path));
        }
        $director->delete();
        return response()->json(['success' => true, 'message' => 'Director deleted successfully.']);
    }

    // USERS CRUD
    public function getUsers()
    {
        return response()->json(User::orderBy('name')->get());
    }

    public function storeUser(Request $request)
    {
        $data = $request->validate([
            'name'     => 'required|string|max:255',
            'email'    => 'required|email|unique:users,email',
            'password' => 'required|string|min:8|confirmed',
        ]);

        $user = User::create([
            'name'     => $data['name'],
            'email'    => $data['email'],
            'password' => Hash::make($data['password']),
        ]);

        return response()->json($user, 201);
    }

    public function updateUser(Request $request, User $user)
    {
        $data = $request->validate([
            'name'     => 'required|string|max:255',
            'email'    => 'required|email|unique:users,email,' . $user->id,
            'password' => 'nullable|string|min:8|confirmed',
        ]);

        $updateData = [
            'name'  => $data['name'],
            'email' => $data['email'],
        ];

        if (!empty($data['password'])) {
            $updateData['password'] = Hash::make($data['password']);
        }

        $user->update($updateData);

        return response()->json($user);
    }

    public function destroyUser(User $user)
    {
        // Prevent deleting yourself
        if ($user->id === Auth::id()) {
            return response()->json(['message' => 'You cannot delete your own administrative account.'], 403);
        }

        // Prevent deleting the last remaining user
        if (User::count() <= 1) {
            return response()->json(['message' => 'Cannot delete the last remaining administrative account.'], 403);
        }

        $user->delete();

        return response()->json(['success' => true, 'message' => 'User deleted successfully.']);
    }
}
