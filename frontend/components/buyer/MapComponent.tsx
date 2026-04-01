"use client";
import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import ProductBottomSheet from "./ProductBottomSheet";

// Fix leaflet icon issue in Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

const vietnamBounds = L.latLngBounds(L.latLng(8.0, 102.1), L.latLng(23.4, 109.5));

const customIcon = new L.Icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// BỘ DỮ LIỆU GIẢ LẬP HACKATHON RẢI RÁC KHẮP VIỆT NAM
export const hackathonMapData = [
  {
    id: 1,
    title: "Sầu riêng Ri6 rụng gốc nứt hộc",
    price: 85000,
    unit: "kg",
    lat: 10.3700, lng: 105.4300, 
    locationName: "Cai Lậy, Tiền Giang",
    quantity: "500 kg",
    farmer_name: "Ông Bảy Sầu Riêng",
    contact: { phone: "0901.234.567", social: "facebook.com/ongbaysrg", address: "Ấp 2, Xã Tam Bình, Cai Lậy, Tiền Giang" },
    images: [
      "/images/saurieng.png",
      "https://images.unsplash.com/photo-1528825871115-3581a5387919?w=600&q=80"
    ],
    description: "Sầu riêng cắt già tinh chín tự nhiên, không nhúng thuốc. Bao đổi trả nếu sượng múi.",
    ai_badge: "PASS",
    ai_comment: "Hình ảnh sầu riêng rõ nét, gai đều, vỏ xanh ngả vàng, không có dấu hiệu nứt nẻ do vận chuyển."
  },
  {
    id: 2,
    title: "Vải thiều Lục Ngạn chính vụ",
    price: 35000,
    unit: "kg",
    lat: 21.3600, lng: 106.6600, 
    locationName: "Lục Ngạn, Bắc Giang",
    quantity: "2 Tấn",
    farmer_name: "HTX Vải Lục Ngạn",
    contact: { phone: "0987.654.321", social: "zalo.me/htxvai", address: "Xã Giáp Sơn, Huyện Lục Ngạn, Bắc Giang" },
    images: [
      "/images/vaithieu.png",
      "https://images.unsplash.com/photo-1601673891480-161fa4dfc78d?w=600&q=80",
      "https://images.unsplash.com/photo-1627964654511-2df80a9762db?w=600&q=80"
    ],
    description: "Vải thiều Lục Ngạn vừa chín tới, cùi dày hạt nhỏ, vị ngọt lịm. Đóng gói thùng xốp đá tiêu chuẩn xuất khẩu.",
    ai_badge: "PASS",
    ai_comment: "Vải màu đỏ đẹp, cuống tươi, kích thước quả đồng đều."
  },
  {
    id: 3,
    title: "Cà phê Robusta rang mộc tự nhiên",
    price: 150000,
    unit: "kg",
    lat: 12.6667, lng: 108.0500, 
    locationName: "Buôn Ma Thuột, Đắk Lắk",
    quantity: "150 kg",
    farmer_name: "Y Niê Kđơk",
    contact: { phone: "0912.345.678", social: "fb.com/amie.coffee", address: "Buôn Ea M'tá, Xã Ea Đing, Cư M'gar, Đắk Lắk" },
    images: [
      "/images/caphe.png",
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80",
      "https://images.unsplash.com/photo-1559525839-b184a4d698c7?w=600&q=80",
      "https://images.unsplash.com/photo-1611162458324-aae1eb4129a4?w=600&q=80"
    ],
    description: "Cà phê hái chín 100%, sơ chế Natural phơi giàn kính. Hương thơm chocolate đậm đà đặc trưng vùng Tây Nguyên.",
    ai_badge: "PASS",
    ai_comment: "Hạt cà phê rang mộc màu nâu chuẩn, không bị cháy khét, hạt đều."
  },
  {
    id: 4,
    title: "Chè Shan Tuyết cổ thụ 100 năm tuổi",
    price: 800000,
    unit: "kg",
    lat: 22.7800, lng: 104.8100, 
    locationName: "Hoàng Su Phì, Hà Giang",
    quantity: "20 kg",
    farmer_name: "Nhà Của Cáo",
    contact: { phone: "0333.222.111", social: "zalo.me/shantuyethg", address: "Thôn Tả Sử Choóng, Hoàng Su Phì, Hà Giang" },
    images: [
      "/images/cheshantuyet.png",
      "https://images.unsplash.com/photo-1594631252845-29fc4cc8c281?w=600&q=80"
    ],
    description: "Hái từ những cây chè cổ thụ sinh sống trên độ cao 1500m quanh năm sương phủ. Trà có vị chát dịu, đọng lại vị ngọt thanh sâu lắng ở cuống họng.",
    ai_badge: "PASS",
    ai_comment: "Xác nhận lá trà Shan Tuyết có lớp lông mao trắng hờ, chuẩn hàng núi cao."
  },
  {
    id: 5,
    title: "Thanh long ruột đỏ VietGAP",
    price: 25000,
    unit: "kg",
    lat: 11.0800, lng: 108.0800, 
    locationName: "Hàm Thuận Nam, Bình Thuận",
    quantity: "5 Tấn",
    farmer_name: "Nông trại Toàn Thắng",
    contact: { phone: "0909.888.777", social: "fb.com/tltoanthang", address: "Thôn Phú Mỹ, Xã Hàm Mỹ, Hàm Thuận Nam, Bình Thuận" },
    images: [
      "/images/thanhlong.png",
      "https://images.unsplash.com/photo-1522719266580-77a82c4ccf75?w=600&q=80",
      "https://images.unsplash.com/photo-1527324688151-0e627063f2b1?w=600&q=80"
    ],
    description: "Thanh long sạch tiêu chuẩn VietGAP, tai xanh trái đỏ rực, thịt chắc ngọt. Nhận đóng container xuất khẩu.",
    ai_badge: "PASS",
    ai_comment: "Hình chụp thanh long tai vẫn còn xanh, da bóng mượt, không có dấu hiệu nấm bệnh."
  }
];

export default function MapComponent() {
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  return (
    <>
      <MapContainer
        center={[15.87, 105.8]} // Center of Vietnam roughly
        zoom={6}
        minZoom={5}
        maxBounds={vietnamBounds}
        maxBoundsViscosity={1.0}
        zoomControl={false}
        className="w-full h-full z-0 dark:brightness-90 transition-all dark:contrast-125"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {hackathonMapData.map(p => (
          <Marker 
            key={p.id} 
            position={[p.lat, p.lng]} 
            icon={customIcon}
            eventHandlers={{
              click: () => setSelectedProduct(p),
            }}
          />
        ))}
      </MapContainer>

      {/* Product Details Bottom Sheet */}
      <ProductBottomSheet 
        product={selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
      />
    </>
  );
}
