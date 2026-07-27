<?php

header("Content-Type: application/json");

require_once "../config/Database.php";

$database = new Database();
$db = $database->getConnection();

$sql = "
    SELECT
        mc.id AS category_id,
        mc.name AS category_name,
        mc.slug,

        ms.id AS section_id,
        ms.section_name,

        mi.id AS item_id,
        mi.item_name,
        mi.item_link

        FROM main_categories mc

LEFT JOIN category_sections ms
    ON mc.id = ms.main_category_id

LEFT JOIN menu_items mi
    ON ms.id = mi.section_id


    ORDER BY mc.id, ms.id, mi.id
";

$result = $db->query($sql);

$navigation = [];

while ($row = $result->fetch_assoc()) {

    $categoryId = $row["category_id"];

    if (!isset($navigation[$categoryId])) {

        $navigation[$categoryId] = [
            "id" => $row["category_id"],
            "name" => $row["category_name"],
            "slug" => $row["slug"],
            "sections" => []
        ];
    }

    $sectionId = $row["section_id"];

    if ($sectionId !== null) {

        if (
            !isset(
            $navigation[$categoryId]["sections"][$sectionId]
        )
        ) {

            $navigation[$categoryId]["sections"][$sectionId] = [
                "id" => $sectionId,
                "name" => $row["section_name"],
                "items" => []
            ];
        }

        if ($row["item_id"] !== null) {

            $navigation[$categoryId]["sections"][$sectionId]["items"][] = [
                "id" => $row["item_id"],
                "name" => $row["item_name"],
                "link" => $row["item_link"]
            ];
        }
    }
}

echo json_encode([
    "success" => true,
    "data" => array_values($navigation)
]);