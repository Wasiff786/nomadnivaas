<?php
// admin/functions.php
if (file_exists('../config.php')) {
    include '../config.php';
} elseif (file_exists('config.php')) {
    include 'config.php';
} else {
    die("Configuration file missing. Please ensure config.php exists in the root or admin folder.");
}

$baseUrl = "https://firestore.googleapis.com/v1/projects/$projectId/databases/(default)/documents/packages";

// Helper: Convert Firestore JSON to PHP Array
function firestoreToPHP($data) {
    if (isset($data['stringValue'])) return $data['stringValue'];
    if (isset($data['integerValue'])) return (int)$data['integerValue'];
    if (isset($data['doubleValue'])) return (float)$data['doubleValue'];
    if (isset($data['booleanValue'])) return $data['booleanValue'];
    if (isset($data['arrayValue'])) {
        $arr = [];
        if (isset($data['arrayValue']['values'])) {
            foreach ($data['arrayValue']['values'] as $v) {
                $arr[] = firestoreToPHP($v);
            }
        }
        return $arr;
    }
    if (isset($data['mapValue'])) {
        $obj = [];
        if (isset($data['mapValue']['fields'])) {
            foreach ($data['mapValue']['fields'] as $k => $v) {
                $obj[$k] = firestoreToPHP($v);
            }
        }
        return $obj;
    }
    return null;
}

// Helper: Convert PHP Array/Value to Firestore JSON
function phpToFirestore($val) {
    if (is_int($val)) return ['integerValue' => (string)$val];
    if (is_float($val)) return ['doubleValue' => $val];
    if (is_bool($val)) return ['booleanValue' => $val];
    if (is_array($val)) {
        // Check if it's a list (indexed array) or map (associative array)
        if (empty($val) || array_keys($val) === range(0, count($val) - 1)) {
            $values = [];
            foreach ($val as $v) {
                $values[] = phpToFirestore($v);
            }
            return ['arrayValue' => ['values' => $values]];
        } else {
            $fields = [];
            foreach ($val as $k => $v) {
                $fields[$k] = phpToFirestore($v);
            }
            return ['mapValue' => ['fields' => $fields]];
        }
    }
    return ['stringValue' => (string)$val];
}

function getPackages($pageSize = 10, $pageToken = null) {
    global $baseUrl, $apiKey;
    $url = "$baseUrl?key=$apiKey&pageSize=$pageSize";
    if ($pageToken) {
        $url .= "&pageToken=" . urlencode($pageToken);
    }
    
    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    $response = curl_exec($ch);
    curl_close($ch);
    
    $data = json_decode($response, true);
    $packages = [];
    $nextPageToken = $data['nextPageToken'] ?? null;
    
    if (isset($data['documents'])) {
        foreach ($data['documents'] as $doc) {
            $pkg = firestoreToPHP(['mapValue' => ['fields' => $doc['fields']]]);
            $pkg['id'] = basename($doc['name']); // Get ID from document path
            $packages[] = $pkg;
        }
    }
    return ['packages' => $packages, 'nextPageToken' => $nextPageToken];
}

// Get total count of all packages (for stats)
function getTotalPackageCount() {
    global $baseUrl, $apiKey;
    $url = "$baseUrl?key=$apiKey&pageSize=500"; // Fetch up to 500 to count
    
    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    $response = curl_exec($ch);
    curl_close($ch);
    
    $data = json_decode($response, true);
    return isset($data['documents']) ? count($data['documents']) : 0;
}

function getPackage($id) {
    global $baseUrl, $apiKey;
    $url = "$baseUrl/$id?key=$apiKey";
    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    
    if ($httpCode != 200) return null;
    
    $data = json_decode($response, true);
    if (isset($data['fields'])) {
        $pkg = firestoreToPHP(['mapValue' => ['fields' => $data['fields']]]);
        $pkg['id'] = basename($data['name']);
        return $pkg;
    }
    return null;
}

function savePackage($data, $id = null) {
    global $baseUrl, $apiKey;
    
    // Prepare fields
    $fields = [];
    foreach ($data as $k => $v) {
        if ($k === 'id') continue; // ID is in URL
        $fields[$k] = phpToFirestore($v);
    }
    
    $payload = json_encode(['fields' => $fields]);
    
    if ($id) {
        // Update (PATCH)
        $url = "$baseUrl/$id?key=$apiKey";
        // Need to construct updateMask if we want partial updates, but we'll specific full update or just let it merge?
        // Firestore REST PATCH merges by default if you don't specify updateMask? No, it replaces if no mask? 
        // Actually, "update" method replaces. "patch" method updates.
        // Let's use PATCH with query params to update all fields passed
        // For simplicity in this script, we'll iterate keys to creating updateMask
        $mask = [];
        foreach(array_keys($fields) as $field) {
            $mask[] = "updateMask.fieldPaths=$field";
        }
        $maskStr = implode('&', $mask);
        $url .= "&$maskStr";
        
        $ch = curl_init($url);
        curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
    } else {
        // Create (POST)
        // We need an ID. Let's filter one or let Firestore generate?
        // User requirements usually imply specific IDs or auto-IDs.
        // Let's generate a simplified ID if not provided, or use auto ID via collection add
        // To use custom ID: POST to parent collection won't work easily with custom ID in REST without query param?
        // Actually REST API createDocument takes `documentId` query param.
        $newId = 'pkg_' . time();
        $url = "$baseUrl?documentId=$newId&key=$apiKey";
        $ch = curl_init($url);
        curl_setopt($ch, CURLOPT_POST, true);
    }
    
    curl_setopt($ch, CURLOPT_POSTFIELDS, $payload);
    curl_setopt($ch, CURLOPT_HTTPHEADER, ['Content-Type: application/json']);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    
    return $httpCode >= 200 && $httpCode < 300;
}

function deletePackage($id) {
    global $baseUrl, $apiKey;
    $url = "$baseUrl/$id?key=$apiKey";
    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'DELETE');
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    return $httpCode == 200;
}
?>
