<?php
// admintour/bookings.php
include 'functions.php';

// Fetch bookings from Firestore
function getBookings() {
    global $projectId, $apiKey;
    $url = "https://firestore.googleapis.com/v1/projects/$projectId/databases/(default)/documents/bookings?key=$apiKey&pageSize=100";
    
    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    $response = curl_exec($ch);
    curl_close($ch);
    
    $data = json_decode($response, true);
    $bookings = [];
    
    if (isset($data['documents'])) {
        foreach ($data['documents'] as $doc) {
            $booking = firestoreToPHP(['mapValue' => ['fields' => $doc['fields']]]);
            $booking['id'] = basename($doc['name']);
            $bookings[] = $booking;
        }
    }
    return $bookings;
}

$bookings = getBookings();
$totalBookings = count($bookings);
$totalRevenue = array_sum(array_map(function($b) { return $b['totalAmount'] ?? 0; }, $bookings));
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bookings - NomadNivaas Admin</title>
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
            <a href="index.php">
                <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>
                <span>Packages</span>
            </a>
            <a href="users.php">
                <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87m-4-12a4 4 0 0 1 0 7.75"/></svg>
                <span>Users</span>
            </a>
            <a href="bookings.php" class="active">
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
                <h1>Bookings</h1>
                <p>All customer bookings and reservations</p>
            </div>
        </div>

        <!-- Stats Cards -->
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-icon" style="background: #FEF3C7; color: #D97706;">
                    <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
                </div>
                <div class="stat-info">
                    <span class="stat-value"><?php echo $totalBookings; ?></span>
                    <span class="stat-label">Total Bookings</span>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon" style="background: #D1FAE5; color: #059669;">
                    <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                </div>
                <div class="stat-info">
                    <span class="stat-value">₹<?php echo number_format($totalRevenue); ?></span>
                    <span class="stat-label">Total Revenue</span>
                </div>
            </div>
        </div>

        <!-- Bookings Table -->
        <?php if (empty($bookings)): ?>
            <div class="empty-state">
                <div class="empty-icon">📋</div>
                <h3>No bookings yet</h3>
                <p>Bookings will appear here when customers make reservations</p>
            </div>
        <?php else: ?>
            <div class="card">
                <div class="card-header">
                    <h3>All Bookings</h3>
                </div>
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>Booking ID</th>
                            <th>Customer</th>
                            <th>Package</th>
                            <th>Travelers</th>
                            <th>Amount</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php foreach ($bookings as $booking): ?>
                            <tr>
                                <td>
                                    <code style="background: var(--gray-100); padding: 4px 8px; border-radius: 4px; font-size: 0.8rem;">
                                        #<?php echo htmlspecialchars(substr($booking['id'], -8)); ?>
                                    </code>
                                </td>
                                <td>
                                    <div class="user-info">
                                        <strong><?php echo htmlspecialchars($booking['customerName'] ?? $booking['userName'] ?? 'N/A'); ?></strong>
                                        <small><?php echo htmlspecialchars($booking['customerEmail'] ?? $booking['userEmail'] ?? ''); ?></small>
                                    </div>
                                </td>
                                <td>
                                    <span style="font-weight: 500;"><?php echo htmlspecialchars($booking['packageTitle'] ?? 'N/A'); ?></span>
                                </td>
                                <td>
                                    <span style="display: flex; align-items: center; gap: 6px;">
                                        <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
                                        <?php echo (int)($booking['travelers'] ?? 0); ?>
                                    </span>
                                </td>
                                <td>
                                    <span class="price">₹<?php echo number_format($booking['totalAmount'] ?? 0); ?></span>
                                </td>
                                <td>
                                    <?php 
                                    $status = strtolower($booking['status'] ?? 'pending');
                                    $statusClass = 'status-pending';
                                    if ($status === 'confirmed') $statusClass = 'status-confirmed';
                                    if ($status === 'cancelled') $statusClass = 'status-cancelled';
                                    ?>
                                    <span class="status-badge <?php echo $statusClass; ?>">
                                        <?php echo ucfirst($status); ?>
                                    </span>
                                </td>
                            </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>
            </div>
        <?php endif; ?>
    </div>

</body>
</html>
