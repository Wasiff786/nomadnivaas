<?php
include 'functions.php';

// Handle Delete
if (isset($_GET['delete'])) {
    if (deletePackage($_GET['delete'])) {
        header("Location: index.php?msg=deleted");
        exit;
    }
}

$pageToken = $_GET['pageToken'] ?? null;
$prevPageToken = $_GET['prevToken'] ?? null;

$result = getPackages(10, $pageToken);
$packages = $result['packages'];
$nextPageToken = $result['nextPageToken'];
$totalPackages = getTotalPackageCount(); // Get actual total count
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Packages - NomadNivaas Admin</title>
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
        <!-- Page Header -->
        <div class="page-header">
            <div class="page-header-left">
                <h1>Packages</h1>
                <p>Manage your travel packages</p>
            </div>
            <a href="edit.php" class="btn btn-primary">
                <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 5v14m-7-7h14"/></svg>
                Add Package
            </a>
        </div>

        <!-- Stats Cards -->
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-icon" style="background: #EDE9FE; color: #7C3AED;">
                    <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>
                </div>
                <div class="stat-info">
                    <span class="stat-value"><?php echo $totalPackages; ?></span>
                    <span class="stat-label">Total Packages</span>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon" style="background: #D1FAE5; color: #059669;">
                    <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                </div>
                <div class="stat-info">
                    <span class="stat-value"><?php echo $totalPackages; ?></span>
                    <span class="stat-label">Active</span>
                </div>
            </div>
        </div>

        <!-- Packages Table -->
        <?php if (empty($packages)): ?>
            <div class="empty-state">
                <div class="empty-icon">📦</div>
                <h3>No packages yet</h3>
                <p>Create your first travel package to get started</p>
                <a href="edit.php" class="btn btn-primary" style="margin-top: 16px;">Add Package</a>
            </div>
        <?php else: ?>
            <div class="card">
                <div class="card-header">
                    <h3>All Packages</h3>
                </div>
                <table class="data-table">
                    <thead>
                        <tr>
                            <th style="width: 70px;">Image</th>
                            <th>Package Details</th>
                            <th>Region</th>
                            <th>Price</th>
                            <th>Duration</th>
                            <th style="width: 100px; text-align: center;">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php foreach ($packages as $pkg): ?>
                            <tr>
                                <td>
                                    <img src="<?php echo htmlspecialchars($pkg['image'] ?? ''); ?>" alt="<?php echo htmlspecialchars($pkg['title'] ?? ''); ?>" class="table-img">
                                </td>
                                <td>
                                    <div class="package-info">
                                        <strong><?php echo htmlspecialchars($pkg['title'] ?? 'Untitled'); ?></strong>
                                        <span class="badge"><?php echo htmlspecialchars($pkg['category'] ?? 'General'); ?></span>
                                    </div>
                                </td>
                                <td>
                                    <span class="region-tag"><?php echo htmlspecialchars($pkg['region'] ?? ''); ?></span>
                                </td>
                                <td>
                                    <span class="price">₹<?php echo number_format($pkg['priceBase'] ?? 0); ?></span>
                                </td>
                                <td>
                                    <span class="duration"><?php echo htmlspecialchars($pkg['durationDays'] ?? 0); ?> Days</span>
                                </td>
                                <td>
                                    <div class="action-buttons">
                                        <a href="edit.php?id=<?php echo urlencode($pkg['id']); ?>" class="action-btn edit" title="Edit">
                                            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                                        </a>
                                        <a href="index.php?delete=<?php echo urlencode($pkg['id']); ?>" class="action-btn delete" title="Delete" onclick="return confirm('Delete this package?');">
                                            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                                        </a>
                                    </div>
                                </td>
                            </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>
            </div>
            
            <!-- Pagination -->
            <?php if($prevPageToken || $nextPageToken): ?>
            <div class="pagination">
                <?php if($prevPageToken): ?>
                    <a href="index.php?pageToken=<?php echo urlencode($prevPageToken); ?>" class="btn btn-outline">
                        <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7"/></svg>
                        Previous
                    </a>
                <?php else: ?>
                    <span></span>
                <?php endif; ?>
                
                <?php if($nextPageToken): ?>
                    <a href="index.php?pageToken=<?php echo urlencode($nextPageToken); ?>&prevToken=<?php echo urlencode($pageToken); ?>" class="btn btn-outline">
                        Next
                        <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>
                    </a>
                <?php endif; ?>
            </div>
            <?php endif; ?>
        <?php endif; ?>
    </div>

</body>
</html>
