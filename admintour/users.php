<?php
// admintour/users.php
include 'functions.php';

// Fetch users from Firestore users collection
function getFirestoreUsers() {
    global $projectId, $apiKey;
    $url = "https://firestore.googleapis.com/v1/projects/$projectId/databases/(default)/documents/users?key=$apiKey&pageSize=100";
    
    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    $response = curl_exec($ch);
    curl_close($ch);
    
    $data = json_decode($response, true);
    $users = [];
    
    if (isset($data['documents'])) {
        foreach ($data['documents'] as $doc) {
            $user = firestoreToPHP(['mapValue' => ['fields' => $doc['fields']]]);
            $user['id'] = basename($doc['name']);
            $users[] = $user;
        }
    }
    return $users;
}

$users = getFirestoreUsers();
$totalUsers = count($users);
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Users - NomadNivaas Admin</title>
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
            <a href="users.php" class="active">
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
                <h1>Users</h1>
                <p>Registered users from Firebase Auth</p>
            </div>
        </div>

        <!-- Stats Cards -->
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-icon" style="background: #DBEAFE; color: #2563EB;">
                    <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
                </div>
                <div class="stat-info">
                    <span class="stat-value"><?php echo $totalUsers; ?></span>
                    <span class="stat-label">Total Users</span>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon" style="background: #D1FAE5; color: #059669;">
                    <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                </div>
                <div class="stat-info">
                    <span class="stat-value"><?php echo $totalUsers; ?></span>
                    <span class="stat-label">Verified</span>
                </div>
            </div>
        </div>

        <!-- Users Table -->
        <?php if (empty($users)): ?>
            <div class="empty-state">
                <div class="empty-icon">👥</div>
                <h3>No users yet</h3>
                <p>Users will appear here when they sign in to your website</p>
            </div>
        <?php else: ?>
            <div class="card">
                <div class="card-header">
                    <h3>All Users</h3>
                </div>
                <table class="data-table">
                    <thead>
                        <tr>
                            <th style="width: 60px;">Avatar</th>
                            <th>User Details</th>
                            <th>Email</th>
                            <th>Provider</th>
                            <th>Last Login</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php foreach ($users as $user): ?>
                            <tr>
                                <td>
                                    <?php if (!empty($user['photoURL'])): ?>
                                        <img src="<?php echo htmlspecialchars($user['photoURL']); ?>" alt="User" class="user-avatar">
                                    <?php else: ?>
                                        <div class="avatar-placeholder">
                                            <?php echo strtoupper(substr($user['displayName'] ?? 'U', 0, 1)); ?>
                                        </div>
                                    <?php endif; ?>
                                </td>
                                <td>
                                    <div class="user-info">
                                        <strong><?php echo htmlspecialchars($user['displayName'] ?? 'Unknown'); ?></strong>
                                        <small>UID: <?php echo htmlspecialchars(substr($user['uid'] ?? $user['id'], 0, 12)); ?>...</small>
                                    </div>
                                </td>
                                <td><?php echo htmlspecialchars($user['email'] ?? 'N/A'); ?></td>
                                <td>
                                    <span class="badge"><?php echo htmlspecialchars(str_replace('.com', '', $user['provider'] ?? 'unknown')); ?></span>
                                </td>
                                <td>
                                    <span style="color: var(--gray-500); font-size: 0.85rem;">
                                        <?php echo htmlspecialchars(substr($user['lastLoginAt'] ?? 'N/A', 0, 16)); ?>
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
