// ============================================================
// cad/case_v4_base.scad
// Meshtastic 外殼 (Heltec WiFi LoRa 32 V4) — 參數化第一版 v1.0
// ============================================================
// 遵循專案規格 V2.0:
//   壁厚 2.4mm / 內部容差 0.3mm / 底座+側邊 1.5mm 條狀散熱網孔
//   Type-C 開孔 11mm x 6mm / SMA 開孔 φ6.5mm / 按鈕開孔 φ3.5mm
//   M3 熱熔螺母柱 (預留孔 φ4.2 x 深 5mm) + M3 螺絲
//
// Heltec V4 關鍵量測 (官方資料表 + 官方 STEP 模型):
//   PCB 51.69 x 25.40 x 1.56mm
//   安裝孔 4x φ2.8 @ (15.61, +-7.00) / (44.61, +-7.00)  [板座標, USB 端為 X=0]
//   USB-C 在短邊 X=0 居中, 凸出板緣約 1mm, 高度位於 PCB 頂面 -0.7..3.2mm
//   Reset / User 按鈕在 USB 兩側 (X=2.15, Y=+-7.91)
//   LoRa IPEX 在板上約 X=33..42 (SMA 轉接座預設放 -Y 長邊)
//
// 注意事項 (實測規格與零件衝突):
//   1. 板載安裝孔為 φ2.8, M3 螺紋(φ3.0)無法直接穿過, 需擴孔至 φ3.2
//      或改用 M2.5 螺絲(螺母柱孔仍可留 φ4.2)。
//   2. M3 螺絲長度: 1.6mm 板 + 5mm 螺母鎖到底建議用 M3x6;
//      M3x8 會先頂到螺母底部, 無法確實夾緊 PCB。
//   3. standoff_h 預設 9.5mm 是為了避開底部焊接的 2.54mm 排針;
//      若沒焊排針可降到 5mm 讓外殼更薄。
// ============================================================

/* [輸出設定] */
part    = "all";      // ["all","base","lid","oled_cover","fit_check"]
explode = 22;         // part="all" 時的展示間距 (mm)
$fn     = 64;

/* [Heltec V4 主板] */
board_x     = 51.7;   // 板長 (官方資料表 51.69mm)
board_y     = 25.4;   // 板寬 (官方資料表 25.40mm)
board_thick = 1.6;    // PCB 厚度

// 安裝孔位置 (官方 STEP 量測, 板座標: X=0 為 USB 端, Y=0 為板中心)
mount_xs  = [15.61, 44.61];
hole_y    = 7.00;
board_hole_d = 2.8;   // 板載孔徑; M3 螺絲需擴孔至 3.2 (見檔頭說明)

// 前緣連接器位置 (板座標)
usb_x = 0;            // USB-C 所在短邊
btn_x = 2.15;         // Reset / User 按鈕中心 X
btn_y = 7.91;         // 按鈕中心 |Y|

/* [間隙與壁厚] */
wall       = 2.4;     // 外殼壁厚 (規格)
tol        = 0.3;     // 內部組件容差 (規格)
floor_t    = 2.4;     // 底座地板厚度
lid_t      = 2.4;     // 上蓋厚度
lip_h      = 4.0;     // 上蓋唇緣高度
lip_clear  = 0.2;     // 唇緣與內壁間隙
lip_w      = 3.0;     // 唇緣壁厚
corner_r   = 3.0;     // 外殼圓角半徑

/* [固定件 - M3 熱熔螺母柱] */
standoff_h = 9.5;     // 螺母柱高 = PCB 底面離地高度 (避開底部排針)
post_d     = 7.5;     // 螺母柱外徑
insert_d   = 4.2;     // 熱熔螺母預留孔徑 (規格)
insert_dep = 5.0;     // 熱熔螺母孔深 (規格)
screw_len  = 6.0;     // 建議 M3x6 (規格寫 8mm, 見檔頭說明)

/* [PCB 上方淨高與 OLED] */
comp_clear = 12.0;    // PCB 頂面以上淨高 (V4 OLED 保護支架約 10mm)
oled_w     = 25;      // OLED 視窗寬 (X)
oled_h     = 14;      // OLED 視窗高 (Y) — 0.96" 有效顯示約 21.7 x 10.9mm
oled_cx    = 24;      // 視窗中心 (板座標 X, 需用游標卡尺驗證)
oled_cy    = 0;       // 視窗中心 Y
oled_ledge = 1.5;     // 視窗沉台寬 (放透明蓋)
oled_cover_t = 1.0;   // 透明蓋厚度

/* [開孔: USB / 按鈕 / SMA] */
usb_w     = 11;       // Type-C 開孔寬 (規格 11mm)
usb_h     = 6;        // Type-C 開孔高 (規格 6mm)
btn_d     = 3.5;      // 按鈕開孔直徑 (規格 3.5mm)
ant_d     = 6.5;      // SMA 開孔外徑 (規格 6.5mm)
ant_x     = 37;       // SMA 中心 (板座標 X, 對應 LoRa IPEX 區域)
ant_z_off = 3;        // SMA 中心高 = PCB 頂面 + 此值

/* [18650 電池倉] */
battery_enable = true;
battery_len    = 70;  // 電池倉內長 (一般 1x18650 支架約 66~73mm)
battery_h      = 19;  // 電池+支架高度 (18650 直徑 18.3mm)
div_t      = 2.4;     // 電池隔板厚度
div_top_gap = 6;      // 隔板頂部留空 (走線/通風)
notch_w    = 10;      // 隔板底部走線缺口寬
notch_h    = 4;       // 隔板底部走線缺口高

/* [散熱網孔] */
vent_w   = 1.5;       // 條狀網孔寬 (規格 1.5mm)
vent_gap = 4.0;       // 網孔間距
vent_floor = true;    // 底座地板網孔
vent_side  = true;    // 兩側長邊網孔
vent_back  = true;    // 後牆網孔

// ============================================================
// 計算區
// ============================================================
inner_x  = board_x + 2 * tol;              // 主板區內長
inner_y  = board_y + 2 * tol;              // 內寬
inner_z  = max(standoff_h + board_thick + comp_clear,
               battery_h + 1.5);           // 內高 (取主板與電池較高者)
inner_len = inner_x + (battery_enable ? battery_len : 0);
out_x    = inner_len + 2 * wall;
out_y    = inner_y + 2 * wall;
base_h   = floor_t + inner_z;              // 底座總高
inner_r  = max(corner_r - wall, 0.6);      // 內腔圓角
front    = -inner_len / 2;                 // 前牆內面 X (USB 端)
back     =  inner_len / 2;                 // 後牆內面 X
board_top = standoff_h + board_thick;      // PCB 頂面高度

// ============================================================
// 基礎模組
// ============================================================

// 圓角長方體 (原點在左下角)
module rrect(xs, ys, zs, r) {
    translate([r, r, 0])
        minkowski() {
            cube([xs - 2 * r, ys - 2 * r, zs - 0.02]);
            cylinder(r = r, h = 0.02, $fn = 64);
        }
}

// 圓角長方體 (X/Y 置中於原點, Z 由 0 向上)
module rrect_c(xs, ys, zs, r) {
    translate([-xs / 2 + r, -ys / 2 + r, 0])
        minkowski() {
            cube([xs - 2 * r, ys - 2 * r, zs - 0.02]);
            cylinder(r = r, h = 0.02, $fn = 64);
        }
}

// M3 熱熔螺母柱
module post() {
    difference() {
        cylinder(d = post_d, h = standoff_h, $fn = 48);
        translate([0, 0, standoff_h - insert_dep])
            cylinder(d = insert_d, h = insert_dep + 0.01, $fn = 48);
    }
}

// 四顆主板固定柱
module mount_posts() {
    for (mx = mount_xs, my = [-hole_y, hole_y])
        translate([front + mx, my, 0]) post();
}

// 電池隔板 (含底部走線缺口)
module divider() {
    if (battery_enable) {
        translate([front + inner_x, -inner_y / 2, 0])
            difference() {
                cube([div_t, inner_y, inner_z - div_top_gap]);
                translate([0, inner_y / 2 - notch_w / 2, -0.01])
                    cube([div_t + 0.02, notch_w, notch_h]);
            }
    }
}

// ============================================================
// 開孔
// ============================================================

// Type-C 開孔 (前牆)
module usb_cut() {
    cz = board_top + 1.25;   // USB-C 連接器中心高 (PCB 頂面 +1.25)
    translate([front - wall - 0.01, -usb_w / 2, cz - usb_h / 2])
        cube([wall + 0.02, usb_w, usb_h]);
}

// Reset / User 按鈕按壓柱開孔 (前牆到按鈕的隧道)
module button_cuts() {
    btn_zc = board_top + 1.27;   // 按鈕中心高 (PCB 頂面 +1.27)
    start  = front - wall - 0.5; // 隧道起點 (牆外)
    end    = front + btn_x;      // 隧道終點 (按鈕中心)
    for (y = [-btn_y, btn_y])
        translate([(start + end) / 2, y, btn_zc])
            rotate([0, 90, 0])
                cylinder(d = btn_d, h = end - start, center = true, $fn = 48);
}

// SMA 轉接頭開孔 (-Y 長邊, 靠近 LoRa IPEX)
module sma_cut() {
    cz = board_top + ant_z_off;
    // 從 -Y 長邊向外側打通 (SMA 座中心對應 LoRa IPEX 區域)
    translate([front + ant_x, -(inner_y / 2 + wall / 2), cz])
        rotate([90, 0, 0])
            cylinder(d = ant_d, h = wall + 1.0, center = true, $fn = 64);
}

// 地板條狀散熱網孔
module floor_vents() {
    if (vent_floor) {
        for (x = [-53, -36, -10])   // 主板區 (避開四顆螺母柱)
            translate([x - vent_w / 2, -7, -floor_t - 0.01])
                cube([vent_w, 14, floor_t + 0.02]);
        if (battery_enable)
            for (x = [15, 25, 35, 45, 55])   // 電池區
                translate([x - vent_w / 2, -7, -floor_t - 0.01])
                    cube([vent_w, 14, floor_t + 0.02]);
    }
}

// 兩側長邊散熱網孔
module side_vents() {
    if (vent_side) {
        for (sy = [-1, 1], x = [front + 6 : vent_w + vent_gap : front + inner_x - 6]) {
            if (sy == 1 || abs((x + vent_w / 2) - (front + ant_x)) > ant_d / 2 + 2.5)
                translate([x, sy > 0 ? (inner_y / 2) : -(inner_y / 2 + wall), 5])
                    cube([vent_w, wall + 0.02, 8]);
        }
        if (battery_enable)
            for (sy = [-1, 1], x = [front + inner_x + 6 : vent_w + vent_gap : back - 6])
                translate([x, sy > 0 ? (inner_y / 2) : -(inner_y / 2 + wall), 5])
                    cube([vent_w, wall + 0.02, 8]);
    }
}

// 後牆散熱網孔
module back_vents() {
    if (vent_back)
        for (y = [-12 : 4 : 12])
            translate([back, y - vent_w / 2, 5])
                cube([wall + 0.02, vent_w, 8]);
}

// ============================================================
// 底座
// ============================================================
module base() {
    // z=0 = 腔體地面 (內腔底面); 地板位在 z=-floor_t..0
    // 地板厚 floor_t; 前/後/側牆與內腔 (z=0) 皆以此為基準
    difference() {
        union() {
            translate([0, 0, -floor_t])
                difference() {
                    rrect_c(out_x, out_y, base_h, corner_r);
                    translate([0, 0, floor_t])
                        rrect_c(inner_len, inner_y, inner_z + 0.02, inner_r);
                }
            mount_posts();
            divider();
        }
        usb_cut();
        button_cuts();
        sma_cut();
        floor_vents();
        side_vents();
        back_vents();
    }
}

// ============================================================
// 上蓋
// ============================================================
module lip() {
    difference() {
        rrect_c(inner_len - 2 * lip_clear, inner_y - 2 * lip_clear, lip_h, 1.6);
        translate([0, 0, -0.01])
            rrect_c(inner_len - 2 * lip_clear - 2 * lip_w,
                    inner_y - 2 * lip_clear - 2 * lip_w,
                    lip_h + 0.02, 1.2);
    }
}

module oled_window() {
    cx = front + oled_cx;
    translate([cx - oled_w / 2, oled_cy - oled_h / 2, -0.01])
        cube([oled_w, oled_h, lid_t + 0.02]);
    // 沉台: 讓透明蓋與蓋面齊平
    translate([cx - (oled_w / 2 + oled_ledge), oled_cy - (oled_h / 2 + oled_ledge),
               lid_t - oled_cover_t])
        cube([oled_w + 2 * oled_ledge, oled_h + 2 * oled_ledge, oled_cover_t + 0.02]);
}

module lid() {
    difference() {
        union() {
            rrect_c(out_x, out_y, lid_t, corner_r);
            translate([0, 0, -lip_h]) lip();
        }
        oled_window();
    }
}

// 透明 OLED 蓋片 (可選, 用透明料列印)
module oled_cover() {
    cw = oled_w + 2 * oled_ledge - 0.3;
    ch = oled_h + 2 * oled_ledge - 0.3;
    rrect_c(cw, ch, oled_cover_t, 0.8);
}

// 組裝對位檢查片: 印出後直接比對實體板子
module fit_check() {
    translate([0, -board_y / 2, 0])
        difference() {
            rrect(board_x, board_y, 1.6, 2.0);
            for (mx = mount_xs, my = [-hole_y, hole_y])
                translate([mx, my, -0.01])
                    cylinder(d = board_hole_d, h = 1.62, $fn = 48);
            // USB 缺口
            translate([-1.0, -usb_w / 2, -0.01])
                cube([3, usb_w, 1.62]);
            // 按鈕開孔對位
            for (y = [-btn_y, btn_y])
                translate([0.5, y, -0.01])
                    cylinder(d = btn_d + 0.4, h = 1.62, $fn = 48);
            // OLED 視窗蝕刻記號 (對位用)
            translate([oled_cx - oled_w / 2, -oled_h / 2, 1.2])
                cube([oled_w, oled_h, 0.3]);
        }
}

// ============================================================
// 輸出
// ============================================================
module assembly() {
    base();
    translate([0, 0, inner_z + explode]) lid();
}

if (part == "all")        assembly();
else if (part == "base")  base();
else if (part == "lid")   lid();
else if (part == "oled_cover") oled_cover();
else if (part == "fit_check")  fit_check();

// 列印建議:
//   底座: 開口朝上列印, 螺母柱為直立圓柱不需支撐;
//         地板網孔為 1.5mm 橋接, 一般 FDM 可直接印。
//   上蓋: 內面朝下列印 (唇緣朝上)。
