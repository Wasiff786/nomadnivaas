<?php
include 'functions.php';

$pkg = [];
$isEdit = false;

// Fetch data if editing
if (isset($_GET['id'])) {
    $isEdit = true;
    $pkg = getPackage($_GET['id']);
    if (!$pkg) die("Package not found");
}

// Handle Form Submit
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = [
        'title' => $_POST['title'],
        'region' => $_POST['region'],
        'category' => $_POST['category'],
        'durationDays' => (int)$_POST['durationDays'],
        'priceBase' => (int)$_POST['priceBase'],
        'shortDescription' => $_POST['shortDescription'],
        'longDescription' => $_POST['longDescription'],
        'image' => $_POST['image'],
        // Simple arrays for comma-separated inputs
        'tags' => array_map('trim', explode(',', $_POST['tags'])),
        'amenities' => array_map('trim', explode(',', $_POST['amenities'])),
        'highlights' => array_map('trim', explode(',', $_POST['highlights'])),
        'gallery' => array_map('trim', explode("\n", $_POST['gallery'])),
        // Itinerary generation (simple placeholder logic for now, or maintain existing)
        // For a full admin, we'd need a dynamic itinerary builder, but let's keep it simple:
        // preserve existing if edit, or generate default if new
        'itinerary' => $isEdit && isset($pkg['itinerary']) ? $pkg['itinerary'] : []
    ];
    
    // Coordinates
    if (!empty($_POST['lat']) && !empty($_POST['lng'])) {
        $data['coordinates'] = [
            'lat' => (float)$_POST['lat'],
            'lng' => (float)$_POST['lng']
        ];
    }
    
    // If itinerary is empty (new pkg), add a dummy one
    if (empty($data['itinerary'])) {
        $arr = [];
        for($i=1; $i<=$data['durationDays']; $i++) {
            $arr[] = ['day'=>$i, 'title'=>"Day $i", 'description'=>"Activity for day $i"];
        }
        $data['itinerary'] = $arr;
    }

    if (savePackage($data, $isEdit ? $pkg['id'] : null)) {
        header("Location: index.php?msg=saved");
        exit;
    } else {
        $error = "Failed to save package.";
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo $isEdit ? 'Edit' : 'Add'; ?> Package - NomadAdmin</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <div class="sidebar">
        <div class="sidebar-brand">
            <div class="brand-icon">🏔️</div>
            <h2>NomadNivaas</h2>
        </div>
        <nav class="sidebar-nav">
            <a href="index.php" class="active">
                <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>
                <span>Packages</span>
            </a>
            <a href="users.php">
                <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87m-4-12a4 4 0 0 1 0 7.75"/></svg>
                <span>Users</span>
            </a>
            <a href="bookings.php">
                <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
                <span>Bookings</span>
            </a>
        </nav>
        <div class="sidebar-footer">
            <a href="../" target="_blank">
                <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/></svg>
                <span>View Site</span>
            </a>
        </div>
    </div>

    <div class="main-content">
        <div class="page-header">
            <div class="page-header-left">
                <a href="index.php" style="display: inline-flex; align-items: center; gap: 6px; color: var(--gray-500); text-decoration: none; font-size: 0.85rem; margin-bottom: 8px;">
                    <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                    Back to Packages
                </a>
                <h1><?php echo $isEdit ? 'Edit Package' : 'Add New Package'; ?></h1>
                <p><?php echo $isEdit ? 'Update package details' : 'Create a new travel package'; ?></p>
            </div>
        </div>

        <div class="form-container">
            <?php if (isset($error)): ?>
                <div style="background: #FEE2E2; color: #B91C1C; padding: 16px; margin-bottom: 24px; border-radius: 8px; font-size: 0.9rem;"><?php echo $error; ?></div>
            <?php endif; ?>

            <form method="POST">
                
                <div class="form-row">
                    <div class="form-group">
                        <label>Package Title</label>
                        <input type="text" name="title" value="<?php echo htmlspecialchars($pkg['title'] ?? ''); ?>" required>
                    </div>
                    <div class="form-group">
                        <label>Region</label>
                        <select name="region" required>
                            <?php 
                            $regions = ['Kashmir','Ladakh','Himachal','Uttarakhand','Rajasthan','Kerala','Goa','North East','Andaman'];
                            $current = $pkg['region'] ?? '';
                            foreach($regions as $r) {
                                echo "<option value='$r' " . ($current == $r ? 'selected' : '') . ">$r</option>";
                            }
                            ?>
                        </select>
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label>Category</label>
                        <select name="category">
                            <?php 
                            $cats = ['Honeymoon','Adventure','Family','Religious','Nature','Luxury','Budget'];
                            $current = $pkg['category'] ?? '';
                            foreach($cats as $c) {
                                echo "<option value='$c' " . ($current == $c ? 'selected' : '') . ">$c</option>";
                            }
                            ?>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Duration (Days)</label>
                        <input type="number" name="durationDays" value="<?php echo htmlspecialchars($pkg['durationDays'] ?? 3); ?>" required>
                    </div>
                    <div class="form-group">
                        <label>Base Price (₹)</label>
                        <input type="number" name="priceBase" value="<?php echo htmlspecialchars($pkg['priceBase'] ?? ''); ?>" required>
                    </div>
                </div>

                <div class="form-group">
                    <label>Short Description</label>
                    <input type="text" name="shortDescription" value="<?php echo htmlspecialchars($pkg['shortDescription'] ?? ''); ?>" required>
                </div>

                <div class="form-group">
                    <label>Long Description</label>
                    <textarea name="longDescription" required><?php echo htmlspecialchars($pkg['longDescription'] ?? ''); ?></textarea>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label>Main Image URL</label>
                        <input type="text" name="image" value="<?php echo htmlspecialchars($pkg['image'] ?? ''); ?>" placeholder="https://..." required>
                    </div>
                </div>

                <div class="form-group">
                    <label>Gallery URLs (One per line)</label>
                    <textarea name="gallery" placeholder="https://..." style="height: 150px;"><?php echo htmlspecialchars(implode("\n", $pkg['gallery'] ?? [])); ?></textarea>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label>Coordinates (Lat)</label>
                        <input type="text" name="lat" value="<?php echo htmlspecialchars($pkg['coordinates']['lat'] ?? ''); ?>" placeholder="e.g 34.0837">
                    </div>
                    <div class="form-group">
                        <label>Coordinates (Lng)</label>
                        <input type="text" name="lng" value="<?php echo htmlspecialchars($pkg['coordinates']['lng'] ?? ''); ?>" placeholder="e.g 74.7973">
                    </div>
                </div>

                <div class="form-group">
                    <label>Amenities (Comma separated)</label>
                    <input type="text" name="amenities" value="<?php echo htmlspecialchars(implode(', ', $pkg['amenities'] ?? [])); ?>" placeholder="WiFi, AC, Breakfast">
                </div>

                <div class="form-group">
                    <label>Tags (Comma separated)</label>
                    <input type="text" name="tags" value="<?php echo htmlspecialchars(implode(', ', $pkg['tags'] ?? [])); ?>" placeholder="Mountain, Snow, Couple">
                </div>

                <div class="form-group">
                    <label>Highlights (Comma separated)</label>
                    <input type="text" name="highlights" value="<?php echo htmlspecialchars(implode(', ', $pkg['highlights'] ?? [])); ?>" placeholder="Dal Lake, Shikara Ride">
                </div>

                <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 20px;">
                    <?php echo $isEdit ? 'Update Package' : 'Create Package'; ?>
                </button>

            </form>
        </div>
    </div>

</body>
</html>
