<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Best Health Diagnostic & Medical</title>
    <link rel="icon" type="image/png" href="/assets/best-logo.png">
    
    <!-- Google Fonts: Inter, Outfit, DM Sans & Space Grotesk -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Inter:wght@300;400;500;600;700&family=Outfit:wght@400;500;600;700;800&family=Space+Grotesk:wght@300..700&display=swap" rel="stylesheet">
    
    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.jsx'])
</head>
<body class="bg-[#f8fafc] text-slate-900 antialiased selection:bg-blue-500 selection:text-white">
    <div id="root">
        <!-- Static Placeholder Navbar (Visible instantly on reload) -->
        <header class="fixed top-0 inset-x-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100 py-3 shadow-sm">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex justify-between items-center h-16 md:h-18">
                    <a href="/" class="flex items-center">
                        <img src="/assets/best-logo.png" alt="BEST Health Diagnostics logo" class="h-14 sm:h-18 md:h-20 w-auto object-contain" />
                    </a>
                    <nav class="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-500">
                        <a href="/">Home</a>
                        <a href="/about">About</a>
                        <a href="/services">Services</a>
                        <a href="/gallery">Gallery</a>
                        <a href="/contact">Contact</a>
                    </nav>
                    <div class="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-500">
                        <a href="tel:+8801756441699" class="flex items-center gap-2">
                            <span>+880 1756-441699</span>
                        </a>
                        <a href="https://bestehrbd.com/bts/medical.php" target="_blank" rel="noopener noreferrer" class="inline-flex items-center px-4 h-9 rounded-full bg-slate-900 text-white text-xs font-semibold hover:opacity-90 transition">
                            Collect Report
                        </a>
                    </div>
                    <div class="md:hidden flex items-center gap-2">
                        <a href="https://bestehrbd.com/bts/medical.php" target="_blank" rel="noopener noreferrer" class="inline-flex items-center px-2.5 h-7 rounded-full bg-slate-900 text-white text-[11px] font-semibold">
                            Collect Report
                        </a>
                    </div>
                </div>
            </div>
        </header>
        <!-- Static Loader -->
        <div class="min-h-screen bg-slate-50 flex items-center justify-center pt-20">
            <div class="text-center space-y-4">
                <div class="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto"></div>
                <p class="text-sm font-bold text-slate-500 animate-pulse">Loading Health Diagnostic BEST...</p>
            </div>
        </div>
    </div>
</body>
</html>
